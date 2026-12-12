import { readStays } from "@/lib/staysStore";
import { sizedMediaUrl } from "@/lib/media-url";

/**
 * Real photos of Pink Papaya's own listings, for spots that would otherwise show
 * stock pictures. One main photo per stay first, then each stay's next photo.
 * Unsplash/stock links are skipped.
 */
export async function getPropertyPhotos(count: number, width = 720): Promise<string[]> {
  const isOwn = (u?: string) => !!u && !u.includes("unsplash.com") && !u.startsWith("/images/");
  try {
    const stays = await readStays();
    const ordered = [...stays].sort((a: any, b: any) => Number(!!b.featuredOnHome) - Number(!!a.featuredOnHome));
    const out: string[] = [];
    for (let round = 0; round < 3 && out.length < count; round++) {
      for (const s of ordered as any[]) {
        const pics = [s.imageUrl, ...(s.images ?? [])].filter(isOwn);
        const pic = pics[round];
        if (pic && !out.includes(pic)) out.push(pic);
        if (out.length >= count) break;
      }
    }
    return out.map((u) => sizedMediaUrl(u, width));
  } catch {
    return [];
  }
}

/** The stock photos the photo banners shipped with; replaced by real property photos when still in use. */
const STOCK_BANNER = new Set([
  "/images/la-amore.jpg", "/images/stay-view.png", "/images/sempre.jpg", "/images/palm-terrace.png",
  "/images/mediterranean-villa.jpg", "/images/casa-sukriti.jpg", "/images/sunset-suite.png", "/images/garden-nook.png",
  "/images/the-fieldhouse.jpg", "/images/coastal-calm.png", "/images/luxury-villas.jpg", "/images/rooms-and-stay.jpg",
]);

/** Photos for a moving photo banner: the CMS list if someone chose photos, otherwise real property photos. */
export async function bannerPhotosOrProperties(cmsValue?: string): Promise<string> {
  const list = (cmsValue || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const isStockDefault = list.length === 0 || list.every((p) => STOCK_BANNER.has(p));
  if (!isStockDefault) return cmsValue as string;
  const photos = await getPropertyPhotos(12);
  return photos.length >= 6 ? photos.join("\n") : cmsValue || "";
}
