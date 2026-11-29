// The problems the source check reports, held as editor state.
//
// They arrive from outside the editor -- the check reads other files, so it
// cannot run inside a transaction -- which means every offset in them is the
// document's at the time it ran, not now. The field below moves them through
// each edit as it arrives. That mapping is why this is a module with its own
// tests: a stale offset does not fail loudly, it underlines the wrong line.
//
// The two things drawn from the field -- a wavy underline and a gutter dot --
// read it through the functions here, so both agree on what a mark is.

import { EditorState, RangeSet, RangeSetBuilder, StateEffect, StateField } from '@codemirror/state';
import { GutterMarker } from '@codemirror/view';
import type { ProblemRange } from './sourceDiagnostics';

/** Replaces the whole set: a check reports all its problems at once. */
export const setProblems = StateEffect.define<readonly ProblemRange[]>();

export const problems = StateField.define<readonly ProblemRange[]>({
  create: () => [],
  update(value, tr) {
    for (const effect of tr.effects) if (effect.is(setProblems)) return effect.value;
    // Until the scanner catches up, keep each squiggle over the text it was
    // about: an edit above a problem must move it, not paint the line above.
    if (tr.docChanged) {
      return value.flatMap((p) => {
        const from = tr.changes.mapPos(p.from, 1);
        const to = tr.changes.mapPos(p.to, -1);
        return from < to ? [{ ...p, from, to }] : [];
      });
    }
    return value;
  },
});

/** A problem as the page can draw it: inside the document, and never empty. */
export interface ProblemMark {
  from: number;
  to: number;
  severity: ProblemRange['severity'];
  message: string;
}

/**
 * The field's problems clamped to the document. The text may have shrunk since
 * they arrived, and a range past its end is rejected when the decoration set
 * is applied.
 */
export function problemMarks(state: EditorState): ProblemMark[] {
  const end = state.doc.length;
  return state.field(problems).flatMap((p) => {
    const from = Math.min(p.from, end);
    const to = Math.min(p.to, end);
    return from < to ? [{ from, to, severity: p.severity, message: p.message }] : [];
  });
}

/** A gutter dot, in the colour of the worst problem on its line. */
export class ProblemDot extends GutterMarker {
  constructor(readonly severity: ProblemRange['severity']) {
    super();
  }

  override eq(other: GutterMarker): boolean {
    return other instanceof ProblemDot && other.severity === this.severity;
  }

  override toDOM(): Node {
    return createSpan({
      cls: `cm-dita-problem-dot cm-dita-problem-dot-${this.severity}`,
      title: this.severity === 'error' ? 'Error' : 'Warning',
    });
  }
}

/** One dot per line that has a problem; an error wins over a warning on the same line. */
export function problemMarkers(state: EditorState): RangeSet<GutterMarker> {
  const builder = new RangeSetBuilder<GutterMarker>();
  const byLine = new Map<number, ProblemRange['severity']>();
  for (const problem of state.field(problems)) {
    const from = state.doc.lineAt(Math.min(problem.from, state.doc.length)).from;
    if (byLine.get(from) !== 'error') byLine.set(from, problem.severity);
  }
  for (const [from, severity] of [...byLine].sort((a, b) => a[0] - b[0])) {
    builder.add(from, from, new ProblemDot(severity));
  }
  return builder.finish();
}
