// Which views a vault change makes stale.
//
// Obsidian reports four kinds of change; each becomes one or two "changes" a
// view answers on its own. Two rules here are silent when wrong, which is why
// they live in a pure module:
//
//   * a view never reloads its own file from here -- the view reloads it and
//     renders from that;
//   * a map that appears, disappears or is renamed may become (or stop being)
//     the map a document's keys are read from, so *every* view is re-checked,
//     not only the ones whose last render read that file.

export type VaultEventKind = 'modify' | 'create' | 'delete' | 'rename';

export interface VaultChange {
  /** Vault-relative path of the file that changed. */
  path: string;
  /** The path names a .ditamap. */
  isMap: boolean;
  /** The path did not exist before, or no longer does. */
  appearedOrVanished: boolean;
}

/**
 * The changes one vault event stands for.
 *
 * A rename is two changes: the old path is gone (refs to it are broken, keys
 * it defined are gone) and the new one exists (a ref may now resolve). If
 * either end is a map, both halves change the set of maps a document's keys
 * may come from -- the topic a ref pointed to may have become a map, or the
 * other way round.
 */
export function changesFor(
  kind: VaultEventKind,
  path: string,
  oldPath: string | undefined,
  isMapPath: (path: string) => boolean,
): VaultChange[] {
  if (kind === 'rename') {
    const isMap = isMapPath(path) || (oldPath !== undefined && isMapPath(oldPath));
    const changes: VaultChange[] = [];
    if (oldPath !== undefined) changes.push({ path: oldPath, isMap, appearedOrVanished: true });
    changes.push({ path, isMap, appearedOrVanished: true });
    return changes;
  }
  return [{ path, isMap: isMapPath(path), appearedOrVanished: kind !== 'modify' }];
}

/** What the change has to know about the view to decide, worked out by the caller. */
export interface ViewFacts {
  /** Vault-relative path of the file on screen; null for a pane that shows none. */
  filePath: string | null;
  /** The view's last render read the changed file (conref target, key map, ...). */
  reads: boolean;
  /** A map at the changed path can define keys for the file on screen. */
  mapCovers: boolean;
}

export function changeAffectsView(change: VaultChange, facts: ViewFacts): boolean {
  // The view handles its own file: it reloads it and renders from that.
  if (facts.filePath === change.path) return false;
  // A map appearing or vanishing changes which maps a document's keys come
  // from, so views that never read this file may still be stale.
  if (change.isMap && change.appearedOrVanished) return true;
  return facts.reads || (change.isMap && facts.mapCovers);
}
