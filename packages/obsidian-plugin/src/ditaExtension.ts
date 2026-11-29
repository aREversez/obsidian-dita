// Which files this plugin opens, in one place.
//
// Obsidian reports an extension -- and a vault path -- with whatever case the
// file system gave it, so `.DITA` and `docs/Guide.DITAMAP` have to reach the
// view too. Every comparison goes through here and lowercases first: the view,
// the quick switcher, the embed registry and the vault watcher all disagreed
// about case when each did its own `=== 'dita'`.

/** The extensions the DITA view opens, without the dot. Lowercase: this is what Obsidian is given. */
export const DITA_EXTENSIONS = ['dita', 'ditamap'];

/** The part after the last dot, lowercased; empty when the name has no extension. */
function extensionOf(path: string): string {
  const dot = path.lastIndexOf('.');
  // A dot in a folder name (`docs.v2/topic`) is not an extension.
  const slash = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\'));
  return dot > slash + 1 ? path.slice(dot + 1).toLowerCase() : '';
}

/** True for a .dita or .ditamap file, whatever case the extension has. */
export function isDitaExtension(extension: string): boolean {
  return DITA_EXTENSIONS.includes(extension.toLowerCase());
}

/** True for a .ditamap: the only file that has site and book view. */
export function isMapExtension(extension: string): boolean {
  return extension.toLowerCase() === 'ditamap';
}

/** True for a path naming a file the DITA view opens. */
export function isDitaPath(path: string): boolean {
  return isDitaExtension(extensionOf(path));
}

/** True for a path naming a .ditamap. */
export function isMapPath(path: string): boolean {
  return isMapExtension(extensionOf(path));
}
