// Registering the DITA embed: which extensions are taken, and what removing it
// gives back. The embed itself draws DOM, which the tests stand in for nowhere;
// what is worth pinning is that the registry is left as it was found.

import { strict as assert } from 'assert';
import type { App } from 'obsidian';
import { registerDitaEmbed } from '../src/ditaEmbed';

interface Registry {
  taken: Set<string>;
  calls: string[][];
  isExtensionRegistered(ext: string): boolean;
  registerExtensions(exts: string[], creator: unknown): void;
  unregisterExtensions(exts: string[]): void;
}

function registry(taken: string[] = []): Registry {
  const set = new Set(taken);
  const calls: string[][] = [];
  return {
    taken: set,
    calls,
    isExtensionRegistered: (ext) => set.has(ext),
    registerExtensions: (exts) => {
      calls.push(exts);
      for (const ext of exts) set.add(ext);
    },
    unregisterExtensions: (exts) => {
      calls.push(exts);
      for (const ext of exts) set.delete(ext);
    },
  };
}

const appWith = (embedRegistry?: unknown): App => ({ embedRegistry }) as unknown as App;

describe('registerDitaEmbed', () => {
  it('registers both extensions when nothing else has them', () => {
    const reg = registry();
    registerDitaEmbed(appWith(reg));
    assert.deepEqual(reg.calls, [['dita', 'ditamap']]);
    assert.deepEqual([...reg.taken].sort(), ['dita', 'ditamap']);
  });

  it('leaves an extension another creator already took', () => {
    const reg = registry(['dita']);
    registerDitaEmbed(appWith(reg));
    assert.deepEqual(reg.calls, [['ditamap']]);
    assert.ok(reg.taken.has('dita'), 'the other creator keeps its extension');
  });

  it('gives the registry back unchanged when the plugin unloads', () => {
    const reg = registry();
    const remove = registerDitaEmbed(appWith(reg));
    remove();
    assert.deepEqual(reg.calls, [['dita', 'ditamap'], ['dita', 'ditamap']]);
    assert.equal(reg.taken.size, 0);
  });

  it('does nothing when Obsidian has no embed registry here', () => {
    const warn = console.warn;
    const warnings: string[] = [];
    console.warn = (message: string) => void warnings.push(message);
    try {
      const remove = registerDitaEmbed(appWith(undefined));
      assert.equal(typeof remove, 'function');
      assert.doesNotThrow(() => remove());
    } finally {
      console.warn = warn;
    }
    assert.match(warnings.join('\n'), /no embed registry/);
  });

  it('registers nothing, and removes nothing, when both extensions are taken', () => {
    const reg = registry(['dita', 'ditamap']);
    const remove = registerDitaEmbed(appWith(reg));
    assert.deepEqual(reg.calls, []);
    remove();
    assert.deepEqual(reg.calls, []);
  });
});
