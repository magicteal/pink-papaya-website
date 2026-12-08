/** Turns a CMS gallery value (one image link per line) into a list. Safe on server and client. */
export function bannerPhotos(value?: string): string[] | undefined {
  if (!value) return undefined;
  const list = value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  return list.length ? list : undefined;
}
