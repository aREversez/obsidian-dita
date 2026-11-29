import { FileSystemAdapter, Plugin, TFile, WorkspaceLeaf } from 'obsidian';
import { join } from 'path';
import { DitaView, HOVER_SOURCE, VIEW_TYPE_DITA } from './DitaView';
import { DEFAULT_SETTINGS, DitaSettings, SettingsProvider, normalizeSettings } from './settings';
import { DitaSettingTab } from './settingsTab';
import { MODE_LABELS, VIEW_MODES, modesFor } from './viewMode';
import { DitaFileSwitcher, SnippetPicker } from './pickers';
import { mapMayAffect } from './mapScope';
import { registerDitaEmbed } from './ditaEmbed';
import { HeadingTracker, OutlineHeading } from './outlineHeadings';
import { installOutlinePatch, pickOutlineLeaf } from './outlinePatch';
import { STRUCTURES, StructureSpec, WRAPS, WrapSpec } from './snippetsData';

export default class DitaViewerPlugin extends Plugin implements SettingsProvider {
  settings: DitaSettings = { ...DEFAULT_SETTINGS };
  private readonly headings = new HeadingTracker();

  async onload(): Promise<void> {
    this.settings = normalizeSettings(await this.loadData());

    this.registerView(VIEW_TYPE_DITA, (leaf) => new DitaView(leaf, this));
    // Makes .dita and .ditamap files visible in the vault and opens them in the DITA view.
    this.registerExtensions(['dita', 'ditamap'], VIEW_TYPE_DITA);
    this.addSettingTab(new DitaSettingTab(this.app, this, this));
    // Links in the preview preview on hover (Settings > Page preview has the "require Ctrl" switch).
    this.registerHoverLinkSource(HOVER_SOURCE, { display: 'DITA Viewer', defaultMod: true });
    this.register(registerDitaEmbed(this.app));
    this.register(installOutlinePatch(this.app, {
      isDita: (file) => isDitaPath(file.path),
      headings: (file) => this.outlineHeadings(file),
      leafFor: (outline, file) => this.leafShowing(file, (outline.leaf as { group?: string | null }).group),
      activeLine: (outline, file) => {
        const view = this.leafShowing(file, (outline.leaf as { group?: string | null }).group)?.view;
        return view instanceof DitaView ? view.outlineLine() : undefined;
      },
    }));

    for (const mode of VIEW_MODES) {
      this.addCommand({
        id: `mode-${mode}`,
        name: MODE_LABELS[mode],
        checkCallback: (checking) => {
          const view = this.app.workspace.getActiveViewOfType(DitaView);
          if (!view || !modesFor(view.isMapFile()).includes(mode)) return false;
          if (!checking) view.setMode(mode);
          return true;
        },
      });
    }
    this.addCommand({
      id: 'toggle-mode',
      name: 'Toggle reading view and source mode',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        if (!view) return false;
        if (!checking) view.toggleMode();
        return true;
      },
    });
    this.addCommand({
      id: 'wrap-in-element',
      name: 'Wrap selection in an element',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        // The selection only exists in the editor, so the command is offered
        // where the editor is showing.
        if (!view?.hasSource()) return false;
        if (!checking) {
          new SnippetPicker<WrapSpec>(this.app, WRAPS, 'Wrap in…', (spec) => view.applyWrap(spec)).open();
        }
        return true;
      },
    });
    this.addCommand({
      id: 'insert-structure',
      name: 'Insert a structure',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        if (!view?.hasSource()) return false;
        if (!checking) {
          new SnippetPicker<StructureSpec>(this.app, STRUCTURES, 'Insert…', (spec) => view.applyStructure(spec)).open();
        }
        return true;
      },
    });
    this.addCommand({
      id: 'profiling-panel',
      name: 'Show or hide the conditional processing panel',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        if (!view?.hasPreview()) return false;
        if (!checking) view.toggleProfilePanel();
        return true;
      },
    });
    this.addCommand({
      id: 'apply-ditaval',
      name: 'Apply a DITAVAL file',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        if (!view) return false;
        if (!checking) view.chooseDitaval();
        return true;
      },
    });
    this.addCommand({
      id: 'clear-ditaval',
      name: 'Clear the DITAVAL file',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(DitaView);
        if (!view?.hasDitaval()) return false;
        if (!checking) view.clearDitaval();
        return true;
      },
    });
    this.addCommand({
      id: 'quick-switch',
      name: 'Quick switch to a DITA file',
      callback: () => new DitaFileSwitcher(this.app).open(),
    });

    // A theme or light/dark switch changes variable values, which the preview
    // follows on its own; only the scheme flag needs a nudge.
    this.registerEvent(this.app.workspace.on('css-change', () => this.eachView((v) => v.updateScheme())));

    // Re-render and re-check when a file the topic references (conref targets,
    // key maps, ...) or the topic links to changes on disk. The topic itself
    // is not handled here: the view reloads its own file and renders from that.
    // Creation and deletion matter too: "File not found" is fixed by creating
    // the missing file, and a new or removed map changes the key space.
    this.registerEvent(this.app.vault.on('modify', (file) => this.onVaultChange(file.path, isMapPath(file.path))));
    // While Obsidian indexes the vault it fires `create` for every file it
    // already has; those are not changes, so the other three wait for the layout.
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.vault.on('create', (file) => this.onVaultChange(file.path, isMapPath(file.path), true)));
      this.registerEvent(
        this.app.vault.on('delete', (file) => {
          this.headings.forget(file.path);
          this.onVaultChange(file.path, isMapPath(file.path), true);
        }),
      );
      this.registerEvent(
        this.app.vault.on('rename', (file, oldPath) => {
          this.headings.forget(oldPath);
          const map = isMapPath(file.path) || isMapPath(oldPath);
          this.onVaultChange(oldPath, map, true);
          this.onVaultChange(file.path, map, true);
        }),
      );
    });
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
  }

  /**
   * What the Outline lists for `file`: the text on screen, so unsaved edits show
   * too, and the key space its titles are read with.
   */
  private outlineHeadings(file: TFile): OutlineHeading[] {
    const view = this.eachViewOf(file)[0];
    if (!view) return this.headings.lastKnown(file.path);
    return this.headings.headingsFor(file.path, view.getViewData(), isMapPath(file.path), view.outlineKeys());
  }

  /** The DITA view an Outline row should scroll (rules in pickOutlineLeaf). */
  private leafShowing(file: TFile, group: string | null | undefined): WorkspaceLeaf | null {
    const workspace = this.app.workspace;
    const showing = workspace
      .getLeavesOfType(VIEW_TYPE_DITA)
      .filter((leaf) => leaf.view instanceof DitaView && leaf.view.file === file);
    return pickOutlineLeaf(showing, group, (leaf) => (leaf as { group?: string | null }).group, workspace.getMostRecentLeaf());
  }

  private eachViewOf(file: TFile): DitaView[] {
    const views: DitaView[] = [];
    this.eachView((view) => {
      if (view.file === file) views.push(view);
    });
    return views;
  }

  private eachView(fn: (view: DitaView) => void): void {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_DITA)) {
      if (leaf.view instanceof DitaView) fn(leaf.view);
    }
  }

  /**
   * Re-render and re-check the views that read `path`. A .ditamap passes
   * `isMap`: a change there can define or undefine the keys of every topic in
   * or below its folder, and a newly created map was not in any view's
   * dependency list.
   *
   * `mapSetChanged` says the map itself appeared or vanished (create, delete,
   * rename). That changes *which* maps a document's keys are read from -- the
   * new map may be the first one the scan finds, or its removal may expose an
   * older one -- so every view is re-checked, not only those that already
   * knew the file.
   */
  private onVaultChange(path: string, isMap = false, mapSetChanged = false): void {
    const adapter = this.app.vault.adapter;
    if (!(adapter instanceof FileSystemAdapter)) return;
    const basePath = adapter.getBasePath();
    const abs = join(basePath, path);
    this.eachView((view) => {
      if (view.file?.path === path) return;
      const affected =
        (isMap && mapSetChanged) ||
        view.dependsOnAbsolutePath(abs) ||
        (isMap && view.file !== null && mapMayAffect(abs, join(basePath, view.file.path)));
      if (affected) void view.refresh();
    });
  }
}

function isMapPath(path: string): boolean {
  return /\.ditamap$/i.test(path);
}

function isDitaPath(path: string): boolean {
  return /\.dita(map)?$/i.test(path);
}
