/**
 * CMS-uploaded media is pre-optimized to WebP at upload time (see src/lib/media-storage.ts),
 * so re-running it through next/image's runtime optimizer just burns CPU for no quality gain.
 * Unsplash placeholders are likewise served already-optimized by Unsplash's own CDN.
 */
export function isPreOptimizedMedia(src: string): boolean {
  if (!src) return false;
  return (
    src.includes("muscache.com") ||
    src.startsWith("https://images.unsplash.com/") ||
    src.startsWith("/media/") ||
    src.startsWith("/api/media/")
  );
}

/**
 * Ask the photo's own CDN for a copy about `width` px wide. Airbnb (muscache) and Unsplash
 * images skip next/image's optimizer, so without this every card and thumbnail downloads the
 * full original photo. Other sources are returned unchanged.
 */
export function sizedMediaUrl(src: string, width: number): string {
  if (!src) return src;
  try {
    if (src.includes("muscache.com/im/")) {
      const u = new URL(src);
      u.searchParams.set("im_w", String(width));
      return u.toString();
    }
    if (src.startsWith("https://images.unsplash.com/")) {
      const u = new URL(src);
      u.searchParams.set("w", String(width));
      u.searchParams.set("q", "75");
      u.searchParams.set("auto", "format");
      return u.toString();
    }
  } catch {
    /* not a valid URL: use it as is */
  }
  return src;
}
