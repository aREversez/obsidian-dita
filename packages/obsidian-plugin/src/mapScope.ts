// Which open documents a changed .ditamap can affect.
//
// A document's keys are read by walking up from its own folder, scanning each
// level (subfolders included) until a level yields a map. So a map matters to
// a document when either folder lies inside the other: a map in "docs/" reaches
// "docs/sub/t.dita", and a map in "docs/sub/maps/" reaches "docs/sub/t.dita"
// too -- its folder is scanned from within the document's own folder.
//
// A map in a folder beside the document is reached only when the walk climbs
// past the document's folder to a common ancestor; that depends on which maps
// exist, so the render's own dependency list answers it exactly (the maps it
// read are dependencies of the view).

import { dirname, relative } from 'path';
import { outside } from './pathScope';

/** True when `to` is `from` itself or somewhere below it. */
function nested(from: string, to: string): boolean {
  const rel = relative(from, to);
  return rel === '' || !outside(rel);
}

/** True when `mapAbsPath` may feed the key space of `docAbsPath`. */
export function mapMayAffect(mapAbsPath: string, docAbsPath: string): boolean {
  const mapDir = dirname(mapAbsPath);
  const docDir = dirname(docAbsPath);
  return nested(mapDir, docDir) || nested(docDir, mapDir);
}
