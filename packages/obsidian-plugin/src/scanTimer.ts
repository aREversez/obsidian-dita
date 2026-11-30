// The debounce timer behind the source scanner, kept apart from CodeMirror
// so its window handling can be tested on its own.
//
// Obsidian moves an editor between the main window and a popout by
// re-parenting its DOM; the editor view survives the move. Timers belong to
// the window that set them: clearing one on a different window does nothing,
// and a closed window has cancelled its timers already. So the window is
// resolved on every schedule, and the timer is always cleared on the window
// that set it.

/** The part of a window the timer needs; a popout is a window of its own. */
export interface TimerWindow {
  readonly closed: boolean;
  setTimeout(handler: () => void, ms: number): number;
  clearTimeout(id: number): void;
}

export class ScanTimer {
  private timer: number | undefined;
  /** The window that set the pending timer, which may not be the current one. */
  private timerWin: TimerWindow | undefined;

  constructor(
    private readonly dom: { ownerDocument: { defaultView: TimerWindow | null } },
    private readonly delayMs: number,
    private readonly onFire: () => void,
  ) {}

  /** (Re)start the wait, on the window the element lives in now. */
  schedule(): void {
    this.cancel();
    const win = this.dom.ownerDocument.defaultView;
    if (!win || win.closed) return;
    this.timer = win.setTimeout(() => {
      // The timer fired: it is gone, nothing left to clear.
      this.timer = undefined;
      this.timerWin = undefined;
      this.onFire();
    }, this.delayMs);
    this.timerWin = win;
  }

  /** Stop the wait, on the window that set the timer, unless it is closed. */
  cancel(): void {
    if (this.timer !== undefined && this.timerWin && !this.timerWin.closed) {
      this.timerWin.clearTimeout(this.timer);
    }
    this.timer = undefined;
    this.timerWin = undefined;
  }
}