// A minimal DOM for the specs that build elements instead of passing plain
// objects.
//
// Node has no DOM. The find bar (previewFind.ts) builds its own UI with
// Obsidian's element helpers (createDiv, createEl, setText, toggleClass) and
// reads the page through a TreeWalker, so a spec that drives it needs
// something to build into. This is the smallest thing that answers those
// calls: elements with classes, attributes, listeners and children; text
// nodes; a TreeWalker; ranges; and the parts of a window the find bar asks
// for, with the Custom Highlight API left out on request.
//
// It is not a browser. There is no layout: an element reports one fixed rect
// unless a spec marks it `hidden`, and selectors cover only the tag, class and
// attribute tests the code actually makes.

type Listener = (evt: unknown) => void;

export interface ElOptions {
  cls?: string;
  text?: string;
  attr?: Record<string, string>;
  /** An input's type, as createEl takes it. */
  type?: string;
}

/** A text node. The find bar reads `data` and walks up to the element. */
export class StubText {
  parentElement: StubElement | null = null;

  constructor(readonly data: string) {}
}

export class StubElement {
  readonly children: Array<StubElement | StubText> = [];
  parentElement: StubElement | null = null;
  /** A spec sets this for an element the page does not lay out: getClientRects goes empty. */
  hidden = false;
  /** An input's value; the find bar writes the query here. */
  value = '';
  /** What getComputedStyle reports; empty means "as the tag usually is". */
  display = '';
  focused = false;
  scrolledIntoView = 0;

  private readonly classNames = new Set<string>();
  private readonly attributes = new Map<string, string>();
  private readonly listeners = new Map<string, Listener[]>();

  constructor(
    readonly tagName: string,
    readonly ownerDocument: StubDocument,
  ) {}

  // ── what Obsidian adds to every element ──

  createEl(tag: string, options: ElOptions = {}): StubElement {
    const child = this.ownerDocument.createElement(tag);
    if (options.cls) child.addClass(options.cls);
    if (options.type) child.setAttribute('type', options.type);
    for (const [name, value] of Object.entries(options.attr ?? {})) child.setAttribute(name, value);
    if (options.text) child.setText(options.text);
    this.append(child);
    return child;
  }

  createDiv(options: ElOptions = {}): StubElement {
    return this.createEl('div', options);
  }

  createSpan(options: ElOptions = {}): StubElement {
    return this.createEl('span', options);
  }

  setText(text: string): this {
    this.children.length = 0;
    if (text) this.append(new StubText(text));
    return this;
  }

  get textContent(): string {
    return this.children.map((child) => (child instanceof StubText ? child.data : child.textContent)).join('');
  }

  set textContent(text: string) {
    this.setText(text);
  }

  addClass(...names: string[]): void {
    for (const name of names.flatMap((n) => n.split(/\s+/)).filter(Boolean)) this.classNames.add(name);
  }

  removeClass(...names: string[]): void {
    for (const name of names.flatMap((n) => n.split(/\s+/)).filter(Boolean)) this.classNames.delete(name);
  }

  toggleClass(name: string, on?: boolean): void {
    if (on ?? !this.classNames.has(name)) this.classNames.add(name);
    else this.classNames.delete(name);
  }

  hasClass(name: string): boolean {
    return this.classNames.has(name);
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }

  // ── tree ──

  append(child: StubElement | StubText): void {
    child.parentElement = this;
    this.children.push(child);
  }

  remove(): void {
    const parent = this.parentElement;
    if (!parent) return;
    const at = parent.children.indexOf(this);
    if (at >= 0) parent.children.splice(at, 1);
    this.parentElement = null;
  }

  // ── what the find bar asks of a page ──

  getClientRects(): Array<{ width: number; height: number }> {
    return this.hidden ? [] : [{ width: 10, height: 10 }];
  }

  /** Only the selectors the code makes: `.class`, `[attribute]` and a tag name. */
  closest(selector: string): StubElement | null {
    const tests = selector
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    for (let el: StubElement | null = this; el; el = el.parentElement) {
      const candidate = el;
      if (tests.some((test) => candidate.matches(test))) return candidate;
    }
    return null;
  }

  scrollIntoView(): void {
    this.scrolledIntoView++;
  }

  focus(): void {
    this.focused = true;
  }

  select(): void {
    this.focused = true;
  }

  addEventListener(type: string, listener: Listener): void {
    const list = this.listeners.get(type);
    if (list) list.push(listener);
    else this.listeners.set(type, [listener]);
  }

  /** Fire the listeners of `type`, as the page would. */
  dispatch(type: string, evt: Record<string, unknown> = {}): void {
    for (const listener of this.listeners.get(type) ?? []) listener(evt);
  }

  private matches(selector: string): boolean {
    if (selector.startsWith('.')) return this.hasClass(selector.slice(1));
    if (selector.startsWith('[') && selector.endsWith(']')) {
      const inner = selector.slice(1, -1);
      const eq = inner.indexOf('=');
      if (eq < 0) return this.attributes.has(inner);
      const value = inner.slice(eq + 1).replace(/^['"]|['"]$/g, '');
      return this.attributes.get(inner.slice(0, eq)) === value;
    }
    return this.tagName.toLowerCase() === selector.toLowerCase();
  }
}

/** The window the find bar reads timers, styles and the highlight API from. */
export interface StubWindow {
  getComputedStyle(el: StubElement): { display: string };
  CSSStyleSheet?: new () => { replaceSync(text: string): void };
  Highlight?: new (...ranges: unknown[]) => { priority: number };
  CSS?: { highlights: Map<string, unknown> };
}

class StubStyleSheet {
  css = '';

  replaceSync(text: string): void {
    this.css = text;
  }
}

class StubHighlight {
  priority = 0;
  readonly ranges: unknown[];

  constructor(...ranges: unknown[]) {
    this.ranges = ranges;
  }
}

export class StubDocument {
  readonly body: StubElement;
  readonly defaultView: StubWindow;

  constructor(options: { highlight?: boolean } = {}) {
    const highlight = options.highlight ?? true;
    const win: StubWindow = {
      getComputedStyle: (el) => ({ display: el.display || (el.tagName.toLowerCase() === 'span' ? 'inline' : 'block') }),
    };
    if (highlight) {
      win.CSSStyleSheet = StubStyleSheet;
      win.Highlight = StubHighlight;
      win.CSS = { highlights: new Map() };
    }
    this.defaultView = win;
    this.body = this.createElement('body');
  }

  createElement(tag: string): StubElement {
    return new StubElement(tag, this);
  }

  createTextNode(text: string): StubText {
    return new StubText(text);
  }

  /** Every text node under `root`, in document order. */
  createTreeWalker(root: StubElement): { nextNode(): StubText | null } {
    const found: StubText[] = [];
    const walk = (el: StubElement): void => {
      for (const child of el.children) {
        if (child instanceof StubText) found.push(child);
        else walk(child);
      }
    };
    walk(root);
    let at = 0;
    return { nextNode: (): StubText | null => found[at++] ?? null };
  }

  createRange(): StubRange {
    return new StubRange();
  }
}

export class StubRange {
  startContainer: StubText | StubElement | null = null;
  startOffset = 0;
  endContainer: StubText | StubElement | null = null;
  endOffset = 0;

  setStart(node: StubText | StubElement, offset = 0): void {
    this.startContainer = node;
    this.startOffset = offset;
  }

  setEnd(node: StubText | StubElement, offset = 0): void {
    this.endContainer = node;
    this.endOffset = offset;
  }
}

/**
 * The text a range covers, as Range.toString would report it: the start
 * node's tail, every text node between the boundaries, and the end node's
 * head. Only text-node boundaries are supported, which is all the find bar
 * creates.
 */
export function rangeText(range: StubRange): string {
  const { startContainer, endContainer } = range;
  if (!(startContainer instanceof StubText) || !(endContainer instanceof StubText)) return '';
  if (startContainer === endContainer) return startContainer.data.slice(range.startOffset, range.endOffset);
  let root = startContainer.parentElement;
  if (!root) return '';
  while (root.parentElement) root = root.parentElement;
  const nodes: StubText[] = [];
  const walk = (el: StubElement): void => {
    for (const child of el.children) {
      if (child instanceof StubText) nodes.push(child);
      else walk(child);
    }
  };
  walk(root);
  const from = nodes.indexOf(startContainer);
  const to = nodes.indexOf(endContainer);
  if (from < 0 || to <= from) return '';
  let text = startContainer.data.slice(range.startOffset);
  for (let i = from + 1; i < to; i++) text += nodes[i].data;
  return text + endContainer.data.slice(0, range.endOffset);
}

/** A shadow root: the host element, and the stylesheets adopted into it. */
export interface StubShadowRoot {
  host: { ownerDocument: StubDocument };
  adoptedStyleSheets: unknown[];
}

export function createStubDocument(options: { highlight?: boolean } = {}): StubDocument {
  return new StubDocument(options);
}

export function stubShadowRoot(doc: StubDocument): StubShadowRoot {
  return { host: { ownerDocument: doc }, adoptedStyleSheets: [] };
}

/** The first element with this tag under `root`. */
export function firstOfTag(root: StubElement, tag: string): StubElement | undefined {
  for (const child of root.children) {
    if (!(child instanceof StubElement)) continue;
    if (child.tagName === tag) return child;
    const found = firstOfTag(child, tag);
    if (found) return found;
  }
  return undefined;
}

/** The first element carrying `cls` under `root`. */
export function firstByClass(root: StubElement, cls: string): StubElement | undefined {
  for (const child of root.children) {
    if (!(child instanceof StubElement)) continue;
    if (child.hasClass(cls)) return child;
    const found = firstByClass(child, cls);
    if (found) return found;
  }
  return undefined;
}

// The browser global the find bar reads for SHOW_TEXT; Node has none.
const globals = globalThis as { NodeFilter?: { SHOW_TEXT: number } };
globals.NodeFilter ??= { SHOW_TEXT: 4 };
