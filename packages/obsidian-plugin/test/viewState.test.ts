import { strict as assert } from 'assert';
import { join, resolve } from 'path';
import { decodeViewState, encodeViewState } from '../src/viewState';

const root = join('/', 'vault');
const page = resolve(root, 'maps', 'guide', 'intro.dita');

const encode = (over: Partial<Parameters<typeof encodeViewState>[0]> = {}) =>
  encodeViewState({
    mode: 'split',
    profilingIsDefault: true,
    profilingState: { hidden: [] },
    vaultRoot: root,
    ...over,
  });

describe('encodeViewState', () => {
  it('always writes the mode', () => {
    assert.equal(encode({ mode: 'reading' }).mode, 'reading');
    assert.equal(encode({ mode: 'book' }).mode, 'book');
  });

  it('adds nothing else for a pane that is on its defaults', () => {
    assert.deepEqual(encode(), { mode: 'split' });
  });

  it('writes the filter only when the pane applies one', () => {
    const filter = { hidden: ['audience:internal'], highlight: false };
    assert.deepEqual(encode({ profilingIsDefault: false, profilingState: filter }), {
      mode: 'split',
      profiling: filter,
    });
  });

  it('writes a site page vault-relative, and only with a vault to be relative to', () => {
    assert.equal(encode({ sitePageAbs: page }).sitePage, 'maps/guide/intro.dita');
    assert.equal(encode({ sitePageAbs: page, vaultRoot: undefined }).sitePage, undefined);
    assert.equal(encode({ sitePageAbs: undefined }).sitePage, undefined);
  });

  it('writes no site page for a path outside the vault', () => {
    assert.equal(encode({ sitePageAbs: resolve(root, '..', 'other', 'a.dita') }).sitePage, undefined);
    assert.equal(encode({ sitePageAbs: root }).sitePage, undefined);
  });
});

describe('decodeViewState', () => {
  it('takes a mode it knows, and keeps the pane on one it does not', () => {
    assert.equal(decodeViewState({ mode: 'source' }, 'reading', root).mode, 'source');
    assert.equal(decodeViewState({ mode: 'book' }, 'reading', root).mode, 'book');
    // A layout from another build, or one edited by hand.
    assert.equal(decodeViewState({ mode: 'rendered' }, 'split', root).mode, 'split');
    assert.equal(decodeViewState({ mode: 42 }, 'split', root).mode, 'split');
    assert.equal(decodeViewState({}, 'split', root).mode, 'split');
    assert.equal(decodeViewState(null, 'split', root).mode, 'split');
  });

  it('restores the filter only when the state named one', () => {
    // A missing field is "never saved", which leaves the pane as it is.
    assert.equal(decodeViewState({ mode: 'split' }, 'split', root).restoreProfiling, false);
    assert.equal(decodeViewState(null, 'split', root).restoreProfiling, false);
    // An empty filter is a real answer, so it is restored as one.
    const empty = decodeViewState({ profiling: { hidden: [] } }, 'split', root);
    assert.equal(empty.restoreProfiling, true);
    assert.deepEqual(empty.profiling, { hidden: [] });
    // Even a malformed answer is handed on: normalizing belongs to the filter.
    const junk = decodeViewState({ profiling: null }, 'split', root);
    assert.equal(junk.restoreProfiling, true);
    assert.equal(junk.profiling, null);
  });

  it('gives a site page with the file it belongs to', () => {
    const saved = { sitePage: 'maps/guide/intro.dita', file: 'maps/guide.ditamap' };
    assert.deepEqual(decodeViewState(saved, 'site', root).pendingSitePage, {
      page,
      file: 'maps/guide.ditamap',
    });
  });

  it('gives no site page without a file to belong to', () => {
    assert.equal(decodeViewState({ sitePage: 'a.dita' }, 'reading', root).pendingSitePage, undefined);
    assert.equal(decodeViewState({ sitePage: 'a.dita', file: 7 }, 'reading', root).pendingSitePage, undefined);
  });

  it('gives no site page without a vault on this machine', () => {
    assert.equal(
      decodeViewState({ sitePage: 'a.dita', file: 'a.ditamap' }, 'reading', undefined).pendingSitePage,
      undefined,
    );
  });

  it('refuses a page that would leave the vault', () => {
    for (const sitePage of ['../other/a.dita', 'a/../../b.dita', resolve('/', 'etc', 'passwd'), '', 7]) {
      assert.equal(decodeViewState({ sitePage, file: 'a.ditamap' }, 'reading', root).pendingSitePage, undefined);
    }
  });

  it('round-trips what encodeViewState wrote', () => {
    const encoded = encode({ mode: 'site', sitePageAbs: page });
    const decoded = decodeViewState({ ...encoded, file: 'maps/guide.ditamap' }, 'reading', root);
    assert.equal(decoded.mode, 'site');
    assert.deepEqual(decoded.pendingSitePage, { page, file: 'maps/guide.ditamap' });
  });
});
