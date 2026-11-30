// Running a render that keeps being asked for again.
//
// Every keystroke, vault change and mode switch asks the pane to render, and a
// render writes the page, the sidebar and the profiling panel. Two of them
// running at once would interleave half-written pages, so a request that
// arrives while one is running does not start a second: it is remembered, and
// the running loop goes round once more when it is done. A burst of ten
// changes therefore costs two renders, not ten.
//
// Failures stay here too. A render touches the core renderer, the DOM and the
// panel, so it can throw; the loop reports the error and keeps its state
// consistent, because a page that could not be built once must still follow
// the next edit. A report that throws is logged and goes no further.

export interface RenderLoop {
  /**
   * Render now, or once more after the running render. The promise resolves
   * when the render this call started (and any it caused) has finished; a call
   * that only queued a rerun resolves at once.
   */
  request(): Promise<void>;
}

export function createRenderLoop(render: () => void, onError: (error: unknown) => void): RenderLoop {
  let running = false;
  let again = false;

  // The handler shows the error on a pane that may already be going away, so
  // it can throw too. That must not end the loop: a rerun that was queued is
  // still owed, and the caller does not await the promise.
  const report = (error: unknown): void => {
    try {
      onError(error);
    } catch (inner) {
      console.error('DITA Viewer: the render error handler failed', inner);
    }
  };

  const request = async (): Promise<void> => {
    if (running) {
      again = true;
      return;
    }
    running = true;
    try {
      do {
        again = false;
        try {
          render();
        } catch (error) {
          report(error);
        }
      } while (again);
    } finally {
      running = false;
    }
  };

  return { request };
}
