export interface Scheduler {
  set(fn: () => void, ms: number): unknown;
  clear(handle: unknown): void;
}

export const realScheduler: Scheduler = {
  set: (fn, ms) => window.setTimeout(fn, ms),
  clear: (h) => window.clearTimeout(h as number),
};

/**
 * A scheduler on one window. A popout has its own timers, and clearing a handle
 * on the wrong window leaves the callback to fire anyway.
 */
export function schedulerFor(getWin: () => Window): Scheduler {
  return {
    set: (fn, ms) => getWin().setTimeout(fn, ms),
    clear: (h) => getWin().clearTimeout(h as number),
  };
}

export interface Debounced {
  /** Run after `ms` of quiet; each call restarts the wait. */
  (): void;
  /** Run now if one is pending. */
  flush(): void;
  cancel(): void;
  pending(): boolean;
}

export function debounce(fn: () => void, getDelayMs: () => number, scheduler: Scheduler = realScheduler): Debounced {
  let handle: unknown;
  let waiting = false;
  const run = (): void => {
    waiting = false;
    handle = undefined;
    fn();
  };
  const d = (() => {
    if (waiting) scheduler.clear(handle);
    waiting = true;
    handle = scheduler.set(run, getDelayMs());
  }) as Debounced;
  d.flush = () => {
    if (!waiting) return;
    scheduler.clear(handle);
    run();
  };
  d.cancel = () => {
    if (!waiting) return;
    scheduler.clear(handle);
    waiting = false;
    handle = undefined;
  };
  d.pending = () => waiting;
  return d;
}
