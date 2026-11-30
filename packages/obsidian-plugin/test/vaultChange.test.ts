import { strict as assert } from 'assert';
import { isMapPath } from '../src/ditaExtension';
import { VaultChange, changeAffectsView, changesFor } from '../src/vaultChange';

const changes = (kind: 'modify' | 'create' | 'delete' | 'rename', path: string, oldPath?: string) =>
  changesFor(kind, path, oldPath, isMapPath);

const facts = (over: Partial<Parameters<typeof changeAffectsView>[1]> = {}) => ({
  filePath: 'topics/a.dita',
  reads: false,
  mapCovers: false,
  ...over,
});

const change = (over: Partial<VaultChange> = {}): VaultChange => ({
  path: 'maps/main.ditamap',
  isMap: true,
  appearedOrVanished: false,
  ...over,
});

describe('changesFor', () => {
  it('turns a modify into one change that leaves the file set alone', () => {
    assert.deepEqual(changes('modify', 'topics/a.dita'), [
      { path: 'topics/a.dita', isMap: false, appearedOrVanished: false },
    ]);
    assert.deepEqual(changes('modify', 'maps/main.ditamap'), [
      { path: 'maps/main.ditamap', isMap: true, appearedOrVanished: false },
    ]);
  });

  it('marks a created or deleted path as having appeared or vanished', () => {
    for (const kind of ['create', 'delete'] as const) {
      assert.deepEqual(changes(kind, 'topics/a.dita'), [
        { path: 'topics/a.dita', isMap: false, appearedOrVanished: true },
      ]);
    }
  });

  it('turns a rename into the old path and the new one', () => {
    assert.deepEqual(changes('rename', 'topics/b.dita', 'topics/a.dita'), [
      { path: 'topics/a.dita', isMap: false, appearedOrVanished: true },
      { path: 'topics/b.dita', isMap: false, appearedOrVanished: true },
    ]);
  });

  it('treats both halves of a rename as a map change when either end is a map', () => {
    // A topic renamed to a map: the topics that ref'd it lose (or gain) a key source.
    assert.deepEqual(changes('rename', 'maps/main.ditamap', 'topics/a.dita'), [
      { path: 'topics/a.dita', isMap: true, appearedOrVanished: true },
      { path: 'maps/main.ditamap', isMap: true, appearedOrVanished: true },
    ]);
    // And the other way round.
    assert.deepEqual(changes('rename', 'topics/a.dita', 'maps/main.ditamap'), [
      { path: 'maps/main.ditamap', isMap: true, appearedOrVanished: true },
      { path: 'topics/a.dita', isMap: true, appearedOrVanished: true },
    ]);
  });

  it('reports the new path alone when the event names no old one', () => {
    assert.deepEqual(changes('rename', 'topics/b.dita'), [
      { path: 'topics/b.dita', isMap: false, appearedOrVanished: true },
    ]);
  });
});

describe('changeAffectsView', () => {
  it('leaves the view that shows the changed file to reload it itself', () => {
    assert.equal(changeAffectsView(change({ path: 'topics/a.dita', isMap: false }), facts({ reads: true })), false);
    // Even a map appears/vanishes under the view's own file: it renders from its own load.
    assert.equal(changeAffectsView(change({ path: 'topics/a.dita' }), facts()), false);
  });

  it('re-checks every view when a map appears or vanishes', () => {
    // The view never read this map, but it may be the one its keys come from now.
    assert.equal(changeAffectsView(change({ appearedOrVanished: true }), facts()), true);
  });

  it('re-checks the views that read the changed file', () => {
    assert.equal(changeAffectsView(change({ isMap: false, path: 'topics/b.dita' }), facts({ reads: true })), true);
  });

  it('re-checks a view whose keys that map can define', () => {
    assert.equal(changeAffectsView(change({ path: 'maps/sibling/main.ditamap' }), facts({ mapCovers: true })), true);
  });

  it('leaves a view that neither read the file nor takes keys from it alone', () => {
    assert.equal(changeAffectsView(change({ path: 'maps/far/away.ditamap' }), facts()), false);
    // A plain file appearing elsewhere is nothing to a topic that does not ref it.
    assert.equal(changeAffectsView(change({ isMap: false, appearedOrVanished: true }), facts()), false);
  });
});
