// The problems the source check reports, as editor state: replaced as a set,
// moved through every edit, and read back as marks a page can draw.

import { strict as assert } from 'assert';
import { EditorState } from '@codemirror/state';
import { ProblemDot, problemMarks, problemMarkers, problems, setProblems } from '../src/sourceProblems';
import type { ProblemRange } from '../src/sourceDiagnostics';

const error = (from: number, to: number, message = 'bad'): ProblemRange => ({ from, to, severity: 'error', message });
const warning = (from: number, to: number, message = 'meh'): ProblemRange => ({ from, to, severity: 'warning', message });

/** A state holding `doc`, with `list` as the problems the check reported for it. */
function withProblems(doc: string, list: readonly ProblemRange[]): EditorState {
  const empty = EditorState.create({ doc, extensions: [problems] });
  return empty.update({ effects: setProblems.of(list) }).state;
}

describe('source problems', () => {
  it('replaces the whole set, keeping none of the earlier one', () => {
    const first = withProblems('one\ntwo', [error(0, 3, 'first'), warning(4, 7, 'second')]);
    assert.deepEqual(
      first.field(problems).map((p) => p.message),
      ['first', 'second'],
    );
    const next = first.update({ effects: setProblems.of([error(4, 7, 'only')]) }).state;
    assert.deepEqual(
      next.field(problems).map((p) => p.message),
      ['only'],
    );
  });

  it('moves a problem when an edit lands above it', () => {
    const before = withProblems('one\ntwo', [error(4, 7)]);
    const after = before.update({ changes: { from: 0, insert: 'XX\n' } }).state;
    assert.deepEqual(
      after.field(problems).map((p) => [p.from, p.to]),
      [[7, 10]],
    );
  });

  it('leaves a problem where it is when an edit lands below it', () => {
    const before = withProblems('one\ntwo', [error(0, 3)]);
    const after = before.update({ changes: { from: 7, insert: '\nthree' } }).state;
    assert.deepEqual(
      after.field(problems).map((p) => [p.from, p.to]),
      [[0, 3]],
    );
  });

  it('drops a problem whose text the edit deleted', () => {
    const before = withProblems('one\ntwo', [error(4, 7)]);
    const after = before.update({ changes: { from: 4, to: 7 } }).state;
    assert.deepEqual(after.field(problems), []);
  });

  it('clamps a mark to a document that shrank', () => {
    const state = withProblems('abc', [error(1, 99)]);
    assert.deepEqual(problemMarks(state), [{ from: 1, to: 3, severity: 'error', message: 'bad' }]);
  });

  it('draws no mark for a problem that is now past the end', () => {
    assert.deepEqual(problemMarks(withProblems('abc', [error(10, 20)])), []);
  });

  it('puts one dot on a line, however many problems it has, and an error wins', () => {
    // Lines: 'aa' 0-2, 'bbb' 3-6, 'cccc' 7-11, 'ddddd' 12-17.
    const state = withProblems('aa\nbbb\ncccc\nddddd', [warning(0, 1), warning(4, 5), error(5, 6), error(13, 15)]);
    const dots: ProblemDot[] = [];
    for (let cursor = problemMarkers(state).iter(); cursor.value; cursor.next()) dots.push(cursor.value as ProblemDot);
    assert.deepEqual(
      dots.map((dot) => dot.severity),
      ['warning', 'error', 'error'],
    );
  });

  it('puts the dot of a problem past the end on the last line instead of throwing', () => {
    const state = withProblems('aa\nbb', [error(99, 120)]);
    const dots: ProblemDot[] = [];
    for (let cursor = problemMarkers(state).iter(); cursor.value; cursor.next()) dots.push(cursor.value as ProblemDot);
    assert.equal(dots.length, 1);
  });
});
