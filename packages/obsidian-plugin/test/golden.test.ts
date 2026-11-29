import { strict as assert } from 'assert';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { parseDitaval } from '@dita-viewer/core';
import { renderBookFile, renderDitaFile, renderDitamapFile } from '../src/renderFile';

// A core upgrade can change the preview without changing a single type: 0.4.0
// recoloured XML comments and broken-reference hints that way. Typecheck cannot
// see it. These goldens are the record of what the plugin renders today, so a
// quiet change to an attribute, a class or a label arrives as a diff here
// rather than in someone's vault.
//
// Re-record on purpose: UPDATE_GOLDEN=1 npm test -w obsidian-dita
// A failing golden is a question -- is the new output right? -- not a chore.

const GOLDEN_DIR = join(__dirname, '..', '..', 'test', 'golden');
const updating = process.env.UPDATE_GOLDEN === '1';

/**
 * Blank out what differs per machine, and put one element per line so a diff
 * reads. The core's own indentation is dropped first: it is layout, not output.
 */
function canonical(html: string, vault: string): string {
  return html
    .split(vault)
    .join('<vault>')
    .split('\\')
    .join('/')
    .replace(/\n\s*/g, '')
    .replace(/></g, '>\n<');
}

function matchesGolden(name: string, html: string, vault: string): void {
  const actual = canonical(html, vault);
  const path = join(GOLDEN_DIR, `${name}.html`);
  if (updating) {
    mkdirSync(GOLDEN_DIR, { recursive: true });
    writeFileSync(path, `${actual}\n`);
    return;
  }
  assert.ok(existsSync(path), `no golden "${name}": re-record with UPDATE_GOLDEN=1 npm test -w obsidian-dita`);
  assert.equal(
    actual,
    readFileSync(path, 'utf8').replace(/\n$/, ''),
    `the HTML for "${name}" changed; if the new output is right, re-record with UPDATE_GOLDEN=1`,
  );
}

const res = (rel: string): string => `app://vault/${rel}`;

describe('golden: a topic', () => {
  let vault: string;

  beforeEach(() => {
    vault = mkdtempSync(join(tmpdir(), 'dita-golden-topic-'));
    mkdirSync(join(vault, 'maps'));
    mkdirSync(join(vault, 'topics'));
    mkdirSync(join(vault, 'img'));
    writeFileSync(
      join(vault, 'maps', 'main.ditamap'),
      '<?xml version="1.0"?><map><title>Guide</title>' +
        '<keydef keys="product"><topicmeta><keywords><keyword>Acme Suite</keyword></keywords></topicmeta></keydef>' +
        '<keydef keys="guide" href="../topics/guide.dita"/></map>',
    );
    writeFileSync(
      join(vault, 'topics', 'shared.dita'),
      '<concept id="s"><title>Shared</title><conbody><p id="legal">Reused sentence.</p></conbody></concept>',
    );
  });
  afterEach(() => rmSync(vault, { recursive: true, force: true }));

  // Covers the four things an upgrade tends to disturb: the key space (keyref),
  // reuse (conref), link shapes (xref by href and by key) and the resource URL.
  const XML =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<concept id="c1"><title>Install</title><conbody>' +
    '<p>Welcome to <keyword keyref="product"/>.</p>' +
    '<p conref="shared.dita#s/legal"/>' +
    '<p>See <xref href="other.dita#o1/step">the steps</xref> and <xref keyref="guide"/>.</p>' +
    '<p><image href="../img/a.png" alt="Screenshot"/></p>' +
    '<note type="tip"><p>Turn it off and on again.</p></note>' +
    '</conbody></concept>';

  it('renders the same HTML as when the golden was recorded', () => {
    const r = renderDitaFile({
      xml: XML,
      absPath: join(vault, 'topics', 't.dita'),
      vaultRoot: vault,
      toResourceUrl: res,
    });
    assert.equal(r.error, undefined);
    matchesGolden('topic', r.html, vault);
  });
});

describe('golden: a book with conditional processing', () => {
  let vault: string;

  beforeEach(() => {
    vault = mkdtempSync(join(tmpdir(), 'dita-golden-book-'));
    mkdirSync(join(vault, 'maps'));
    mkdirSync(join(vault, 'topics'));
    writeFileSync(
      join(vault, 'topics', 'alpha.dita'),
      '<topic id="a"><title>Alpha</title><body>' +
        '<p audience="internal">Draft note.</p><p>Shared text.</p>' +
        '</body></topic>',
    );
    writeFileSync(
      join(vault, 'topics', 'beta.dita'),
      '<topic id="b"><title>Beta</title><body><p>Second topic.</p></body></topic>',
    );
  });
  afterEach(() => rmSync(vault, { recursive: true, force: true }));

  // Records what the filter does today: the excluded topic *entry* goes, and a
  // profiled paragraph in a rendered topic is labelled, not removed.
  it('rerenders the same merged page with the same profiling marks', () => {
    const r = renderBookFile({
      xml:
        '<?xml version="1.0"?><map><title>Guide</title>' +
        '<topicref href="../topics/alpha.dita"/>' +
        '<topicref href="../topics/beta.dita" audience="internal"/>' +
        '</map>',
      absPath: join(vault, 'maps', 'main.ditamap'),
      vaultRoot: vault,
      toResourceUrl: res,
      filter: {
        ditaval: parseDitaval('<val><prop action="exclude" att="audience" val="internal"/></val>'),
        hidden: new Set(),
      },
    });
    assert.equal(r.error, undefined);
    matchesGolden('book-profiled', r.html, vault);
  });
});

describe('golden: a map', () => {
  let vault: string;

  beforeEach(() => {
    vault = mkdtempSync(join(tmpdir(), 'dita-golden-map-'));
    mkdirSync(join(vault, 'maps'));
    mkdirSync(join(vault, 'topics'));
    writeFileSync(join(vault, 'topics', 'intro.dita'), '<topic id="i"><title>Intro</title><body><p>Hi.</p></body></topic>');
  });
  afterEach(() => rmSync(vault, { recursive: true, force: true }));

  it('renders the same outline tree', () => {
    const r = renderDitamapFile({
      xml:
        '<?xml version="1.0"?><map><title>Guide</title>' +
        '<topichead navtitle="Part I"><topicref href="../topics/intro.dita"/></topichead>' +
        '<topicref href="../topics/missing.dita" navtitle="Not there"/>' +
        '</map>',
      absPath: join(vault, 'maps', 'main.ditamap'),
      vaultRoot: vault,
    });
    assert.equal(r.error, undefined);
    matchesGolden('map', r.html, vault);
  });
});
