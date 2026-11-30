// Whether one absolute path is inside another.
//
// `startsWith` is not the test: "/vault-notes" starts with "/vault" without
// being inside it, and a path may differ from the vault root only in case.
// path.relative answers the question the way the file system asks it.

import { isAbsolute, relative, sep } from 'path';

/** Is `rel` (from path.relative) a step out of the base, rather than into it? */
export function outside(rel: string): boolean {
  return rel === '' || rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel);
}

/** True when `absPath` is `root` itself or somewhere inside it. */
export function within(root: string, absPath: string): boolean {
  const rel = relative(root, absPath);
  return rel === '' || !outside(rel);
}
