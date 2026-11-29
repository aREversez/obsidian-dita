import { strict as assert } from 'assert';
import { isDitaExtension, isDitaPath, isMapExtension, isMapPath } from '../src/ditaExtension';

describe('dita file names', () => {
  it('takes an extension in any case', () => {
    assert.equal(isDitaExtension('dita'), true);
    assert.equal(isDitaExtension('DITA'), true);
    assert.equal(isDitaExtension('Ditamap'), true);
    assert.equal(isDitaExtension('md'), false);
    assert.equal(isDitaExtension(''), false);
  });

  it('tells a map from a topic, in any case', () => {
    assert.equal(isMapExtension('ditamap'), true);
    assert.equal(isMapExtension('DITAMAP'), true);
    assert.equal(isMapExtension('dita'), false);
    assert.equal(isMapExtension(''), false);
  });

  it('reads a vault path, whatever its case', () => {
    assert.equal(isDitaPath('docs/Guide.DITA'), true);
    assert.equal(isDitaPath('docs/Guide.DITAMAP'), true);
    assert.equal(isDitaPath('docs/notes.md'), false);
    assert.equal(isMapPath('docs/book.ditamap'), true);
    assert.equal(isMapPath('docs/book.dita'), false);
  });

  it('does not take a dot in a folder name for an extension', () => {
    assert.equal(isDitaPath('docs.v2/topic'), false);
    assert.equal(isDitaPath('docs.v2/topic.dita'), true);
    // A file named ".dita" has no extension, as Obsidian sees it.
    assert.equal(isDitaPath('docs/.dita'), false);
  });
});
