// The find bar over a real (if static) page: what it counts, what it paints,
// and what it leaves behind when the pane goes away.

import { strict as assert } from 'assert';
import { PreviewFind, PreviewFindHost } from '../src/previewFind';
import { StubDocument, StubElement, StubRange, StubShadowRoot, StubText, createStubDocument, firstByClass, firstOfTag, rangeText, stubShadowRoot } from './domStub';

interface Page {
  doc: StubDocument;
  body: StubElement;
  barParent: StubElement;
  shadow: StubShadowRoot;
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
    options: {
      highlight?: boolean;
      selection?: string;
      paragraphs?: Array<string | Paragraph>;
      /** Build the page's body by hand, for inline markup a plain paragraph cannot hold. */
      build?: (body: StubElement, doc: StubDocument) => void;
    } = {},
  ): Page {
    const doc = createStubDocument({ highlight: options.highlight });
    const body = doc.createElement('div');
    if (options.build) {
      options.build(body, doc);
    } else {
      for (const paragraph of options.paragraphs ?? ['alpha beta', 'beta gamma']) {
        const text = typeof paragraph === 'string' ? paragraph : paragraph.text;
        const el = body.createEl('p', { text });
        if (typeof paragraph !== 'string' && paragraph.hidden) el.addClass('dv-visually-hidden');
      }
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

  /** The ranges painted for all the matches, in match order, in the given window. */
  function paintedRanges(p: Page, doc: StubDocument = p.doc): StubRange[] {
    for (const [name, highlight] of doc.defaultView.CSS?.highlights ?? []) {
      if (name.startsWith('dita-find-') && !name.startsWith('dita-find-current-')) {
        return (highlight as { ranges: StubRange[] }).ranges;
      }
    }
    return [];
  }

  /** A range must cover exactly this text, between exactly these boundaries. */
  function assertCovers(range: StubRange, text: string, start: StubText, startOffset: number, end: StubText, endOffset: number): void {
    assert.equal(rangeText(range), text);
    assert.equal(range.startContainer, start);
    assert.equal(range.startOffset, startOffset);
    assert.equal(range.endContainer, end);
    assert.equal(range.endOffset, endOffset);
  }

  const textOf = (el: StubElement): StubText => el.children[0] as StubText;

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

  it('covers exactly the matched text: one match in a text node', () => {
    const p = page({ paragraphs: ['alpha beta'] });
    p.find.open();
    type(p, 'beta');
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 1);
    const node = textOf(p.body.children[0] as StubElement);
    assertCovers(ranges[0], 'beta', node, 6, node, 10);
  });

  it('covers each of several matches in one text node, at the very start and the very end', () => {
    const p = page({ paragraphs: ['beta one beta'] });
    p.find.open();
    type(p, 'beta');
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 2);
    const node = textOf(p.body.children[0] as StubElement);
    assertCovers(ranges[0], 'beta', node, 0, node, 4);
    assertCovers(ranges[1], 'beta', node, 9, node, 13);
    // The last match ends at the node's end, not one short and not past it.
    assert.equal(ranges[1].endOffset, node.data.length);
  });

  it('covers a phrase across inline markup, from the first node to the last', () => {
    const p = page({
      build: (body, doc) => {
        const para = body.createEl('p');
        para.append(doc.createTextNode('foo '));
        const bold = para.createEl('b', { text: 'bar' });
        bold.display = 'inline';
        para.append(doc.createTextNode(' baz'));
      },
    });
    p.find.open();
    type(p, 'foo bar baz');
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 1);
    const para = p.body.children[0] as StubElement;
    const first = para.children[0] as StubText;
    const boldText = textOf(para.children[1] as StubElement);
    const last = para.children[2] as StubText;
    assertCovers(ranges[0], 'foo bar baz', first, 0, last, 4);
    // A match that ends inside the bold text ends there, not in a later node.
    type(p, 'foo bar');
    const inner = paintedRanges(p);
    assert.equal(inner.length, 1);
    assertCovers(inner[0], 'foo bar', first, 0, boldText, 3);
  });

  it('covers a phrase across a line break, keeping the break in the range', () => {
    const p = page({ paragraphs: ['alpha\nbeta gamma'] });
    p.find.open();
    type(p, 'alpha beta');
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 1);
    const node = textOf(p.body.children[0] as StubElement);
    assertCovers(ranges[0], 'alpha\nbeta', node, 0, node, 10);
  });

  it('is case-insensitive by default, and the Match case toggle narrows the ranges', () => {
    const p = page({ paragraphs: ['Beta beta BETA'] });
    p.find.open();
    type(p, 'beta');
    const node = textOf(p.body.children[0] as StubElement);
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 3);
    assertCovers(ranges[0], 'Beta', node, 0, node, 4);
    assertCovers(ranges[1], 'beta', node, 5, node, 9);
    assertCovers(ranges[2], 'BETA', node, 10, node, 14);

    const caseButton = p.bar.children.find((c) => c instanceof StubElement && c.getAttribute('aria-label') === 'Match case') as StubElement;
    caseButton.dispatch('click');
    assert.equal(p.count.textContent, '1 / 1');
    const exact = paintedRanges(p);
    assert.equal(exact.length, 1);
    assertCovers(exact[0], 'beta', node, 5, node, 9);
  });

  it('does not split a surrogate pair or drift on CJK text', () => {
    const p = page({ paragraphs: ['a\u{1F600}b \u{1F600}c', '\u4F60\u597D\u4E16\u754C \u4F60\u597D'] });
    p.find.open();
    type(p, '\u{1F600}');
    const emojiNode = textOf(p.body.children[0] as StubElement);
    const emoji = paintedRanges(p);
    assert.equal(emoji.length, 2);
    // Each emoji is two UTF-16 units: the boundaries must sit around the pair.
    assertCovers(emoji[0], '\u{1F600}', emojiNode, 1, emojiNode, 3);
    assertCovers(emoji[1], '\u{1F600}', emojiNode, 5, emojiNode, 7);

    type(p, '\u4F60\u597D');
    const cjkNode = textOf(p.body.children[1] as StubElement);
    const cjk = paintedRanges(p);
    assert.equal(cjk.length, 2);
    assertCovers(cjk[0], '\u4F60\u597D', cjkNode, 0, cjkNode, 2);
    assertCovers(cjk[1], '\u4F60\u597D', cjkNode, 5, cjkNode, 7);
  });

  it('covers a phrase with non-BMP text across inline markup', () => {
    const p = page({
      build: (body, doc) => {
        const para = body.createEl('p');
        para.append(doc.createTextNode('\u{1F600} '));
        const bold = para.createEl('b', { text: '\u4F60\u597D' });
        bold.display = 'inline';
        para.append(doc.createTextNode(' \u4E16\u754C'));
      },
    });
    p.find.open();
    type(p, '\u{1F600} \u4F60\u597D');
    const ranges = paintedRanges(p);
    assert.equal(ranges.length, 1);
    const para = p.body.children[0] as StubElement;
    const first = para.children[0] as StubText;
    const boldText = textOf(para.children[1] as StubElement);
    assertCovers(ranges[0], '\u{1F600} \u4F60\u597D', first, 0, boldText, 2);
  });

  it('follows the preview when Obsidian moves the pane to another window', () => {
    const p = page({ paragraphs: ['beta one beta'] });
    p.find.open();
    type(p, 'beta');
    assert.equal(p.doc.defaultView.CSS?.highlights.size, 2);

    // Obsidian re-parents the pane's DOM into the popout without re-creating
    // the view: the shadow host now belongs to the new window's document.
    const popout = createStubDocument();
    p.shadow.host.ownerDocument = popout;
    type(p, 'beta');

    // The old window keeps nothing: its registry is empty and the rules are
    // no longer adopted.
    assert.equal(p.doc.defaultView.CSS?.highlights.size, 0);
    assert.equal(p.shadow.adoptedStyleSheets.length, 1);
    assert.notEqual(p.shadow.adoptedStyleSheets[0], undefined);
    // The new window paints the matches, with the same exact boundaries.
    assert.equal(popout.defaultView.CSS?.highlights.size, 2);
    const ranges = paintedRanges(p, popout);
    assert.equal(ranges.length, 2);
    const node = textOf(p.body.children[0] as StubElement);
    assertCovers(ranges[0], 'beta', node, 0, node, 4);
    assertCovers(ranges[1], 'beta', node, 9, node, 13);

    p.find.destroy();
    assert.equal(popout.defaultView.CSS?.highlights.size, 0);
    assert.equal(p.shadow.adoptedStyleSheets.length, 0);
  });

  it('steps through the matches after a move, without typing again', () => {
    const p = page({ paragraphs: ['beta one beta'] });
    p.find.open();
    type(p, 'beta');
    assert.equal(p.count.textContent, '1 / 2');

    const popout = createStubDocument();
    p.shadow.host.ownerDocument = popout;
    p.input.dispatch('keydown', key('Enter'));
    assert.equal(p.count.textContent, '2 / 2');
    assert.equal(p.doc.defaultView.CSS?.highlights.size, 0);
    assert.equal(paintedRanges(p, popout).length, 2);
  });

  it('keeps the reader\'s place when a step follows a move', () => {
    const p = page({ paragraphs: ['beta one beta two beta'] });
    p.find.open();
    type(p, 'beta');
    p.input.dispatch('keydown', key('Enter'));
    assert.equal(p.count.textContent, '2 / 3');

    const popout = createStubDocument();
    p.shadow.host.ownerDocument = popout;
    // Next from the second match is the third, in the new window as well.
    p.input.dispatch('keydown', key('Enter'));
    assert.equal(p.count.textContent, '3 / 3');
    assert.equal(paintedRanges(p, popout).length, 3);
  });

  it('closes cleanly after the popout it moved into was closed', () => {
    const p = page();
    p.find.open();
    type(p, 'beta');
    const popout = createStubDocument();
    p.shadow.host.ownerDocument = popout;
    type(p, 'beta');
    // The popout closes before the reader closes the bar: clearing must not
    // touch the closed window.
    (popout.defaultView as { closed?: boolean }).closed = true;
    p.input.dispatch('keydown', key('Escape'));
    assert.equal(p.find.isOpen, false);
    assert.equal(p.closed(), 1);
    // The closed window was left alone, not asked to clear anything.
    assert.equal(popout.defaultView.CSS?.highlights.size, 2);
  });
});
