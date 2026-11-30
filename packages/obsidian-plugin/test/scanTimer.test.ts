// The scanner's debounce timer across window moves: Obsidian re-parents an
// editor's DOM between the main window and a popout without re-creating the
// view, and a timer must be set and cleared on the window that owns it.

import { strict as assert } from 'assert';
import { ScanTimer, TimerWindow } from '../src/scanTimer';

/** A window with timers a spec can fire by hand, and a record of every clear. */
class FakeWindow implements TimerWindow {
  closed = false;
  readonly pending = new Map<number, { handler: () => void; ms: number }>();
  readonly cleared: number[] = [];
  private nextId = 1;

  setTimeout(handler: () => void, ms: number): number {
    const id = this.nextId++;
    this.pending.set(id, { handler, ms });
    return id;
  }

  clearTimeout(id: number): void {
    this.cleared.push(id);
    this.pending.delete(id);
  }

  /** Fire every pending timer, as the window's event loop would. */
  fire(): number {
    let fired = 0;
    for (const [id, timer] of [...this.pending]) {
      this.pending.delete(id);
      timer.handler();
      fired++;
    }
    return fired;
  }
}

describe('scan timer', () => {
  function setup() {
    const main = new FakeWindow();
    const dom = { ownerDocument: { defaultView: main as TimerWindow | null } };
    let runs = 0;
    const timer = new ScanTimer(dom, 600, () => runs++);
    return { main, dom, timer, runs: () => runs };
  }

  it('debounces on one window: the later schedule clears the earlier timer', () => {
    const s = setup();
    s.timer.schedule();
    s.timer.schedule();
    assert.equal(s.main.pending.size, 1);
    assert.equal(s.main.cleared.length, 1);
    const [id] = [...s.main.pending.keys()];
    assert.equal(s.main.cleared[0], id - 1);
    assert.equal([...s.main.pending.values()][0].ms, 600);

    assert.equal(s.main.fire(), 1);
    assert.equal(s.runs(), 1);
    // A fired timer is gone: cancelling afterwards clears nothing.
    s.timer.cancel();
    assert.equal(s.main.cleared.length, 1);
  });

  it('after a move to a popout, clears on the old window and sets on the new one', () => {
    const s = setup();
    s.timer.schedule();
    const [oldId] = [...s.main.pending.keys()];

    // Obsidian re-parents the editor's DOM into the popout.
    const popout = new FakeWindow();
    s.dom.ownerDocument.defaultView = popout;
    s.timer.schedule();

    // The old timer was cleared where it was set, not on the new window.
    assert.deepEqual(s.main.cleared, [oldId]);
    assert.equal(s.main.pending.size, 0);
    assert.deepEqual(popout.cleared, []);
    assert.equal(popout.pending.size, 1);

    assert.equal(popout.fire(), 1);
    assert.equal(s.runs(), 1);
    assert.equal(s.main.fire(), 0);
  });

  it('after a move back from a closed popout, scans again on the main window', () => {
    const s = setup();
    const popout = new FakeWindow();
    s.dom.ownerDocument.defaultView = popout;
    s.timer.schedule();

    // The popout closes (its timers die with it) and the editor returns home.
    popout.closed = true;
    s.dom.ownerDocument.defaultView = s.main;
    s.timer.schedule();

    // Nothing was asked of the closed window, and the main window has the timer.
    assert.deepEqual(popout.cleared, []);
    assert.equal(s.main.pending.size, 1);
    assert.equal(s.main.fire(), 1);
    assert.equal(s.runs(), 1);
  });

  it('cancel stops the scan, on the window that set the timer', () => {
    const s = setup();
    s.timer.schedule();
    const popout = new FakeWindow();
    s.dom.ownerDocument.defaultView = popout;
    s.timer.cancel();
    assert.equal(s.main.cleared.length, 1);
    assert.equal(s.main.fire(), 0);
    assert.equal(popout.fire(), 0);
    assert.equal(s.runs(), 0);
  });

  it('does not set a timer on a closed or missing window', () => {
    const s = setup();
    s.main.closed = true;
    s.timer.schedule();
    assert.equal(s.main.pending.size, 0);
    s.dom.ownerDocument.defaultView = null;
    s.timer.schedule();
    assert.equal(s.runs(), 0);
  });
});