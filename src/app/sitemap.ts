import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { readStays } from "@/lib/staysStore";
import { readPosts } from "@/lib/blogStore";
import { readInteriorProjects } from "@/lib/interiorStore";

// Rebuild hourly so new stays, posts and projects are picked up.
export const revalidate = 3600;

function toDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value as string);
  return isNaN(d.getTime()) ? undefined : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    lastModified: Date = now,
  ) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority });

  const staticPages: MetadataRoute.Sitemap = [
    page("/", 1, "weekly"),
    page("/stays", 0.9, "daily"),
    page("/interior", 0.8, "weekly"),
    page("/partner-with-us", 0.7, "monthly"),
    page("/about", 0.6, "monthly"),
    page("/blog", 0.6, "weekly"),
    page("/contact", 0.5, "yearly"),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
    page("/cancellation-and-refund-policy", 0.2, "yearly"),
  ];

  // Each source is optional: if one fails, the rest of the sitemap still builds.
  const [stays, posts, projects] = await Promise.all([
    readStays().catch(() => []),
    readPosts().catch(() => []),
    readInteriorProjects().catch(() => []),
  ]);

  const stayPages = stays.map((s) => ({
    ...page(`/stays/${encodeURIComponent(s.id)}`, 0.8, "weekly", toDate((s as { updatedAt?: unknown }).updatedAt) ?? now),
    images: [s.imageUrl].filter(Boolean).map((u) => (u.startsWith("http") ? u : `${SITE_URL}${u}`)),
  }));
  const postPages = posts.map((p) =>
    page(`/blog/${encodeURIComponent(p.id)}`, 0.5, "monthly", toDate(p.date) ?? now),
  );
  const projectPages = projects.map((p) => page(`/interior/${encodeURIComponent(p.id)}`, 0.6, "monthly"));

  return [...staticPages, ...stayPages, ...projectPages, ...postPages];
}
