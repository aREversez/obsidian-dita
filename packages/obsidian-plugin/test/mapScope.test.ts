import { strict as assert } from 'assert';
import { join } from 'path';
import { mapMayAffect } from '../src/mapScope';

describe('mapMayAffect', () => {
  const vault = join('/vault');

  it('a map affects documents in its folder and below', () => {
    assert.equal(mapMayAffect(join(vault, 'docs', 'a.ditamap'), join(vault, 'docs', 't.dita')), true);
    assert.equal(mapMayAffect(join(vault, 'docs', 'a.ditamap'), join(vault, 'docs', 'sub', 'deep', 't.dita')), true);
    assert.equal(mapMayAffect(join(vault, 'a.ditamap'), join(vault, 'docs', 't.dita')), true);
  });

  it('a map in a subfolder of the document folder affects it too', () => {
    // The key scan of a document also looks inside its own folder, subfolders
    // included: a map in "docs/maps/" feeds "docs/t.dita", and one in
    // "docs/sub/maps/" feeds "docs/sub/t.dita".
    assert.equal(mapMayAffect(join(vault, 'docs', 'sub', 'a.ditamap'), join(vault, 'docs', 't.dita')), true);
    assert.equal(mapMayAffect(join(vault, 'docs', 'maps', 'a.ditamap'), join(vault, 'docs', 't.dita')), true);
    assert.equal(mapMayAffect(join(vault, 'a.ditamap'), join(vault, 'docs', 'sub', 't.dita')), true);
  });

  it('but not a document in an unrelated branch', () => {
    // Such a map is reached only when the key scan climbs past the document's
    // own folder; the render's dependency list (the maps it read) answers that
    // exactly, so this check may say no.
    assert.equal(mapMayAffect(join(vault, 'docs', 'a.ditamap'), join(vault, 'other', 't.dita')), false);
    assert.equal(mapMayAffect(join(vault, 'docs', 'maps', 'a.ditamap'), join(vault, 'other', 't.dita')), false);
  });

  it('is not fooled by a folder whose name starts the same', () => {
    assert.equal(mapMayAffect(join(vault, 'docs', 'a.ditamap'), join(vault, 'docs-old', 't.dita')), false);
    assert.equal(mapMayAffect(join(vault, 'docs-old', 'a.ditamap'), join(vault, 'docs', 't.dita')), false);
  });
});
