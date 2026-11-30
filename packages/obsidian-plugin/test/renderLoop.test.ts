// The render loop behind the pane: one render at a time, a burst collapsed
// into one more, and a failure that does not wedge the pane.

import { strict as assert } from 'assert';
import { RenderLoop, createRenderLoop } from '../src/renderLoop';

describe('render loop', () => {
  it('runs a render for a request, and nothing more', async () => {
    let runs = 0;
    const loop = createRenderLoop(
      () => {
        runs++;
      },
      () => assert.fail('no error expected'),
    );
    await loop.request();
    assert.equal(runs, 1);
    await loop.request();
    assert.equal(runs, 2);
  });

  it('collapses the requests made during a render into one trailing render', async () => {
    let runs = 0;
    const loop: RenderLoop = createRenderLoop(
      () => {
        runs++;
        if (runs === 1) {
          // Three changes land while the first render is in flight.
          void loop.request();
          void loop.request();
          void loop.request();
        }
      },
      () => assert.fail('no error expected'),
    );
    await loop.request();
    assert.equal(runs, 2);
  });

  it('reports a failed render instead of rejecting', async () => {
    const errors: unknown[] = [];
    const loop = createRenderLoop(
      () => {
        throw new Error('boom');
      },
      (error) => errors.push(error),
    );
    // Awaited: a rejection here would fail the test through the caller.
    await loop.request();
    assert.deepEqual(
      errors.map((e) => (e as Error).message),
      ['boom'],
    );
  });

  it('runs the trailing render even when the render it was queued behind failed', async () => {
    let runs = 0;
    const errors: unknown[] = [];
    const loop: RenderLoop = createRenderLoop(
      () => {
        runs++;
        if (runs === 1) {
          void loop.request();
          throw new Error('boom');
        }
      },
      (error) => errors.push(error),
    );
    await loop.request();
    assert.equal(errors.length, 1);
    assert.equal(runs, 2);
  });

  it('renders again on the next request after a failure', async () => {
    let fail = true;
    let runs = 0;
    const loop = createRenderLoop(
      () => {
        runs++;
        if (fail) throw new Error('boom');
      },
      () => undefined,
    );
    await loop.request();
    fail = false;
    await loop.request();
    assert.equal(runs, 2);
  });

  it('survives an error handler that throws, and still runs the trailing render', async () => {
    let runs = 0;
    const logged: unknown[][] = [];
    const original = console.error;
    console.error = (...args: unknown[]) => void logged.push(args);
    try {
      const loop: RenderLoop = createRenderLoop(
        () => {
          runs++;
          if (runs === 1) {
            void loop.request();
            throw new Error('boom');
          }
        },
        () => {
          throw new Error('the pane is gone');
        },
      );
      // Awaited: a rejection here would fail the test through the caller.
      await loop.request();
      assert.equal(runs, 2);
      assert.equal(logged.length, 1);
      // And the loop is not left marked as running.
      await loop.request();
      assert.equal(runs, 3);
    } finally {
      console.error = original;
    }
  });
});
