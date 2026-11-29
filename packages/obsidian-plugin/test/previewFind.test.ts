// The find bar over a real (if static) page: what it counts, what it paints,
// and what it leaves behind when the pane goes away.

import { strict as assert } from 'assert';
import { PreviewFind, PreviewFindHost } from '../src/previewFind';
import { StubDocument, StubElement, createStubDocument, firstByClass, firstOfTag, stubShadowRoot } from './domStub';

interface Page {
  doc: StubDocument;
  body: StubElement;
  barParent: StubElement;
  shadow: { adoptedStyleSheets: unknown[] };
  find: PreviewFind;
  bar: StubElement;
  input: StubElement;
  count: StubElement;
  closed: () => number;
}

interface Paragraph {
  text: string;
  /** Text the page holds but does not show, like a profiled-out block. */
  hidden?: boolean;
}

describe('preview find', () => {
  function page(
    options: { highlight?: boolean; selection?: string; paragraphs?: Array<string | Paragraph> } = {},
  ): Page {
    const doc = createStubDocument({ highlight: options.highlight });
    const body = doc.createElement('div');
    for (const paragraph of options.paragraphs ?? ['alpha beta', 'beta gamma']) {
      const text = typeof paragraph === 'string' ? paragraph : paragraph.text;
      const el = body.createEl('p', { text });
      if (typeof paragraph !== 'string' && paragraph.hidden) el.addClass('dv-visually-hidden');
    }
    const barParent = doc.createElement('div');
    const shadow = stubShadowRoot(doc);
    let closed = 0;
    const host: PreviewFindHost = {
      shadow: shadow as unknown as ShadowRoot,
      body: body as unknown as HTMLElement,
      barParent: barParent as unknown as HTMLElement,
      selectedText: () => options.selection ?? '',
      onClose: () => {
        closed++;
      },
    };
    const find = new PreviewFind(host);
    const bar = barParent.children[0] as StubElement;
    return {
      doc,
      body,
      barParent,
      shadow,
      find,
      bar,
      input: firstOfTag(bar, 'input') as StubElement,
      count: firstByClass(bar, 'dita-find-count') as StubElement,
      closed: () => closed,
    };
  }

  /** Type a query into the bar, as a reader would. */
  function type(p: Page, query: string): void {
    p.input.value = query;
    p.input.dispatch('input');
  }

  const key = (k: string) => ({ key: k, shiftKey: false, preventDefault: () => {}, stopPropagation: () => {} });

  it('counts the matches in the page, and says nothing for an empty query', () => {
    const p = page();
    p.find.open();
    assert.equal(p.count.textContent, '');
    type(p, 'beta');
    assert.equal(p.count.textContent, '1 / 2');
  });

  it('paints with adopted ::highlight rules, and takes them back on destroy', () => {
    const p = page();
    assert.equal(p.shadow.adoptedStyleSheets.length, 1);
    p.find.open();
    type(p, 'beta');
    // One highlight for every match, one for the current one.
    assert.equal(p.doc.defaultView.CSS?.highlights.size, 2);

    p.find.destroy();
    assert.equal(p.shadow.adoptedStyleSheets.length, 0);
    assert.equal(p.doc.defaultView.CSS?.highlights.size, 0);
    assert.equal(p.barParent.children.length, 0);
  });

  it('searches without the Custom Highlight API: only the paint is missing', () => {
    const p = page({ highlight: false });
    assert.equal(p.shadow.adoptedStyleSheets.length, 0);
    p.find.open();
    type(p, 'beta');
    assert.equal(p.count.textContent, '1 / 2');
    assert.equal(p.doc.defaultView.CSS, undefined);
    // Nothing to take back, and nothing to throw.
    p.find.destroy();
    assert.equal(p.barParent.children.length, 0);
  });

  it('starts from the selection, and closes on Escape', () => {
    const p = page({ selection: ' gamma ' });
    p.find.open();
    assert.equal(p.input.value, 'gamma');
    assert.equal(p.count.textContent, '1 / 1');
    assert.equal(p.barParent.hasClass('has-find'), true);

    p.input.dispatch('keydown', key('Escape'));
    assert.equal(p.find.isOpen, false);
    assert.equal(p.closed(), 1);
    assert.equal(p.barParent.hasClass('has-find'), false);
  });

  it('steps through the matches with Enter, wrapping at the end', () => {
    const p = page({ paragraphs: ['beta one beta two'] });
    p.find.open();
    type(p, 'beta');
    assert.equal(p.count.textContent, '1 / 2');

    p.input.dispatch('keydown', key('Enter'));
    assert.equal(p.count.textContent, '2 / 2');
    p.input.dispatch('keydown', key('Enter'));
    assert.equal(p.count.textContent, '1 / 2');

    const paragraph = p.body.children[0] as StubElement;
    assert.ok(paragraph.scrolledIntoView > 0);
  });

  it('skips text the page does not show', () => {
    const p = page({ paragraphs: ['alpha beta', { text: 'beta gamma', hidden: true }] });
    p.find.open();
    type(p, 'beta');
    assert.equal(p.count.textContent, '1 / 1');
  });

  it('says so when nothing matches', () => {
    const p = page();
    p.find.open();
    type(p, 'zed');
    assert.equal(p.count.textContent, 'No results');
    assert.equal(p.bar.hasClass('has-no-results'), true);
  });
});
