// What the page hides, judged on the rendered HTML itself.
//
// The goldens are taken from the renderer's string, before the pane's filter
// runs (applyFilter needs a real DOM), so they can never show
// `profile-filtered-out`. That is not a sign nothing is hidden: the renderer
// keeps profiled elements and stamps them with data-profile-keys, and the pane
// decides per element. This reads those stamps out of the recorded golden and
// asks the same pure question applyFilter asks, so a change in what core
// stamps (or in how a stamp is judged) shows up here, with no DOM involved.
//
// It does not prove the browser hides the element; the stylesheet rule that
// does is checked in profileFixture.test.ts.

import { strict as assert } from 'assert';
import { readFileSync } from 'fs';
import { join } from 'path';
import { parseDitaval } from '@dita-viewer/core';
import type { ProfileFilter } from '@dita-viewer/core';
import { buildFilter, isProfiledOut } from '../src/profileState';

// Compiled to dist-test/test, like golden.test.ts.
const GOLDEN = join(__dirname, '..', '..', 'test', 'golden', 'book-profiled.html');

const excludeInternal = parseDitaval('<val><prop action="exclude" att="audience" val="internal"/></val>');
const excludeLinux = parseDitaval('<val><prop action="exclude" att="platform" val="linux"/></val>');

/** Every profiled element in the golden: its stamp and the text it starts with. */
function profiledElements(): Array<{ keys: string; text: string }> {
  const found: Array<{ keys: string; text: string }> = [];
  // The golden has one element per line.
  for (const line of readFileSync(GOLDEN, 'utf-8').split('\n')) {
    const m = /data-profile-keys="([^"]*)"[^>]*>([^<]*)/.exec(line);
    if (m) found.push({ keys: m[1], text: m[2] });
  }
  return found;
}

function verdicts(filter: ProfileFilter | undefined): Record<string, boolean> {
  return Object.fromEntries(profiledElements().map((e) => [e.text, isProfiledOut(e.keys, filter)]));
}

describe('which profiled elements of the recorded book page the filter hides', () => {
  it('finds the profiled paragraph, so the checks below are not vacuous', () => {
    assert.deepEqual(profiledElements(), [{ keys: 'audience:internal', text: 'Draft note.' }]);
  });

  it('hides it when the .ditaval excludes its value', () => {
    assert.deepEqual(verdicts(buildFilter(excludeInternal, [])), { 'Draft note.': true });
  });

  it('hides it when the reader unticks the value by hand', () => {
    assert.deepEqual(verdicts(buildFilter(undefined, ['audience:internal'])), { 'Draft note.': true });
  });

  it('keeps it with no filter, or a filter about other values', () => {
    assert.deepEqual(verdicts(undefined), { 'Draft note.': false });
    assert.deepEqual(verdicts(buildFilter(excludeLinux, [])), { 'Draft note.': false });
    assert.deepEqual(verdicts(buildFilter(undefined, ['audience:admin'])), { 'Draft note.': false });
  });

  it('judges a stamp with several values by the rule that every value must be excluded', () => {
    const filter = buildFilter(excludeInternal, []);
    assert.equal(isProfiledOut('audience:internal', filter), true);
    assert.equal(isProfiledOut('audience:internal admin', filter), false);
  });
});
