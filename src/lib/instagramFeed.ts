/** Server-only: loads the live Instagram feed (needs the database for token renewal). */
import getLogger from "@/lib/logger";
import { getInstagramToken } from "@/lib/instagramToken";
import {
  DEFAULT_INSTAGRAM_POSTS,
  INSTAGRAM_PROFILE_URL,
  INSTAGRAM_USERNAME,
  type InstagramItem,
  type InstagramProfile,
} from "@/lib/instagram";

const logger = getLogger("Instagram");

/** New posts show on the site within this many seconds. */
const FEED_REVALIDATE_SECONDS = 15 * 60;

type RawMedia = {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  permalink?: string;
  thumbnail_url?: string;
};


/**
 * Fetch recent posts for the connected Instagram account via the Graph API.
 * Cached for an hour so we don't hammer the API on every request. Fails soft:
 * on any error (missing/expired token, network) it returns default fallback posts
 * so the section is always vibrant and visible.
 */
export async function getInstagramFeed(limit = 12): Promise<InstagramItem[]> {
  const token = await getInstagramToken();
  if (!token) return DEFAULT_INSTAGRAM_POSTS.slice(0, limit);

  const fields = "id,caption,media_type,media_url,permalink,thumbnail_url";
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${token}`;

  try {
    const res = await fetch(url, { next: { revalidate: FEED_REVALIDATE_SECONDS } });
    if (!res.ok) {
      logger.error("Instagram feed request failed", { status: res.status });
      return DEFAULT_INSTAGRAM_POSTS.slice(0, limit);
    }
    const json = (await res.json()) as { data?: RawMedia[] };
    const data = Array.isArray(json?.data) ? json.data : [];

    const fetched = data
      .map((m): InstagramItem => ({
        id: m.id,
        permalink: m.permalink ?? INSTAGRAM_PROFILE_URL,
        // Videos/reels have no still image in media_url; use the thumbnail.
        image: m.media_type === "VIDEO" ? m.thumbnail_url || m.media_url || "" : m.media_url || "",
        caption: m.caption ?? "",
        mediaType: m.media_type ?? "IMAGE",
      }))
      .filter((item) => Boolean(item.image));

    return fetched.length > 0 ? fetched : DEFAULT_INSTAGRAM_POSTS.slice(0, limit);
  } catch (e: any) {
    logger.error("Instagram feed error", { error: e?.message });
    return DEFAULT_INSTAGRAM_POSTS.slice(0, limit);
  }
}

/**
 * Fetch account profile (username + follower/media counts). Cached hourly and
 * fails soft to null so the headline can gracefully fall back.
 */
export async function getInstagramProfile(): Promise<InstagramProfile | null> {
  const token = await getInstagramToken();
  if (!token) return null;

  const url = `https://graph.instagram.com/me?fields=username,followers_count,media_count&access_token=${token}`;

  try {
    const res = await fetch(url, { next: { revalidate: FEED_REVALIDATE_SECONDS } });
    if (!res.ok) {
      logger.error("Instagram profile request failed", { status: res.status });
      return null;
    }
    const j = (await res.json()) as {
      username?: string;
      followers_count?: number;
      media_count?: number;
    };
    return {
      username: j.username ?? INSTAGRAM_USERNAME,
      followersCount: Number(j.followers_count) || 0,
      mediaCount: Number(j.media_count) || 0,
    };
  } catch (e: any) {
    logger.error("Instagram profile error", { error: e?.message });
    return null;
  }
}
