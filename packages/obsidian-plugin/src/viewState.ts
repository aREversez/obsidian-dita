// The pane's saved state: what Obsidian writes into the layout when a tab is
// saved, and what the tab reads back when the layout is restored.
//
// The rules are small but silent when wrong -- a bad one shows up as "the mode
// I chose is gone after a restart", which is hard to reproduce and easy to
// blame on Obsidian -- so they are pure functions here and unit-tested. What is
// worth knowing about each:
//
//   mode       always written; a value this version does not know (an older or
//              newer build, a hand-edited layout) falls back to the mode the
//              pane is already in rather than resetting it.
//   profiling  written only when the pane applies a filter, or data.json grows
//              by an empty object per tab. Read with `'profiling' in saved`:
//              a saved empty filter means "no filter", a missing field means
//              "this pane never had one" and it keeps what it has.
//   sitePage   written only when the site view is on a page, and vault-relative
//              (see siteState.ts); it belongs to one file, so it is restored
//              only for that file.

import { sitePageFromState, sitePageToState } from './siteState';
import { ViewMode, parseViewMode } from './viewMode';

/** The fields of a saved pane state this view reads. Everything else is the base view's. */
interface SavedPaneState {
  mode?: unknown;
  profiling?: unknown;
  sitePage?: unknown;
  file?: unknown;
}

export interface EncodedViewState {
  mode: ViewMode;
  /** The filter in force; absent for a pane that applies none. */
  profiling?: unknown;
  /** The site page, vault-relative. */
  sitePage?: string;
}

export interface EncodeViewStateInput {
  mode: ViewMode;
  /** True when nothing differs from a fresh pane: writing it would only add noise. */
  profilingIsDefault: boolean;
  profilingState: unknown;
  /** Absolute path of the page the site view is on, when it has one. */
  sitePageAbs?: string;
  /** Undefined when the vault has no path on this machine, so nothing can be made relative to it. */
  vaultRoot?: string;
}

/** What this view adds to `super.getState()`. */
export function encodeViewState(input: EncodeViewStateInput): EncodedViewState {
  const out: EncodedViewState = { mode: input.mode };
  if (!input.profilingIsDefault) out.profiling = input.profilingState;
  const page = input.vaultRoot && input.sitePageAbs ? sitePageToState(input.vaultRoot, input.sitePageAbs) : undefined;
  if (page !== undefined) out.sitePage = page;
  return out;
}

export interface DecodedViewState {
  mode: ViewMode;
  /** Whether the saved state said anything about the filter; false means keep the pane's own. */
  restoreProfiling: boolean;
  profiling: unknown;
  /** The page a map opens at, once `file` is the file on screen. */
  pendingSitePage?: { page: string; file: string };
}

/**
 * What a saved state asks for. `currentMode` is the fallback for a mode this
 * version cannot show; `vaultRoot` is undefined when the page cannot be placed
 * in this vault, in which case no page is restored.
 */
export function decodeViewState(saved: unknown, currentMode: ViewMode, vaultRoot: string | undefined): DecodedViewState {
  const r = (typeof saved === 'object' && saved !== null ? saved : {}) as SavedPaneState;
  const decoded: DecodedViewState = {
    mode: parseViewMode(r.mode, currentMode),
    // Not a truthiness test: an empty filter is a real answer.
    restoreProfiling: 'profiling' in r,
    profiling: r.profiling,
  };
  const page = vaultRoot ? sitePageFromState(vaultRoot, r.sitePage) : undefined;
  // Without the file it belongs to, the page would land in whatever file the
  // tab happens to show next.
  if (page !== undefined && typeof r.file === 'string') decoded.pendingSitePage = { page, file: r.file };
  return decoded;
}
