import type { Metadata } from "next";
import { env } from "@/lib/env";
import { getCmsPublicContent } from "@/lib/cms/store";

/** Shared SEO helpers: one place for the site URL, brand and per-page metadata. */

export const SITE_NAME = "Pink Papaya Stays";
export const SITE_URL = (env.NEXT_PUBLIC_SITE_URL || "https://pinkpapayastays.com").replace(/\/+$/, "");
export const DEFAULT_OG_IMAGE = "/images/hero-beach.jpg";
export const SITE_DESCRIPTION =
  "Boutique villas and holiday homes in Goa, thoughtfully designed for rest and calm. Book a curated Pink Papaya stay or explore our interior design studio.";

export const CONTACT = {
  phone: "+91 9226591522",
  email: "reservations@pinkpapayastays.com",
  sameAs: ["https://instagram.com/pinkpapayastays", "https://linktr.ee/pinkpapayastays"],
};

/** Absolute URL for a path or a site-relative media link. */
export function absoluteUrl(pathOrUrl?: string | null): string | undefined {
  if (!pathOrUrl) return undefined;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/** Plain text, one line, cut on a word boundary — for meta descriptions. */
export function toDescription(text?: string | null, max = 158): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/<[^>]*>/g, " ").replace(/[*_#>`]/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean || undefined;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 60)).replace(/[\s,.;:–-]+$/, "")}…`;
}

type PageMetaInput = {
  /** Path of the page, e.g. "/stays". Used for the canonical link and og:url. */
  path: string;
  title: string;
  description: string;
  image?: string | null;
  type?: "website" | "article";
  /** CMS page slug: its SEO tab (title, description, keywords, share image) overrides the defaults. */
  cmsSlug?: string;
  noIndex?: boolean;
  publishedTime?: string;
};

/**
 * Builds title, description, canonical, Open Graph and Twitter tags for a page.
 * Titles get the "| Pink Papaya Stays" suffix from the root template unless they already name the brand.
 */
export async function pageMetadata(input: PageMetaInput): Promise<Metadata> {
  let title = input.title;
  let description = input.description;
  let image = input.image || DEFAULT_OG_IMAGE;
  let keywords: string[] | undefined;

  if (input.cmsSlug) {
    try {
      const seo = (await getCmsPublicContent(input.cmsSlug))?.seo;
      if (seo?.title) title = seo.title;
      if (seo?.description) description = seo.description;
      if (seo?.ogImageUrl) image = seo.ogImageUrl;
      if (seo?.keywords?.length) keywords = seo.keywords;
    } catch {
      /* fall back to the defaults */
    }
  }

  const hasBrand = /pink\s*papaya/i.test(title);
  const fullTitle = hasBrand ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = absoluteUrl(image);
  const url = absoluteUrl(input.path);

  return {
    title: hasBrand ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: input.path },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      title: fullTitle,
      description,
      images: imageUrl ? [{ url: imageUrl, alt: title }] : undefined,
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: input.noIndex ? { index: false, follow: true } : undefined,
  };
}

/* ───────────────────────────── Structured data ───────────────────────────── */

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo-files/logo-black.svg"),
    email: CONTACT.email,
    telephone: CONTACT.phone,
    sameAs: CONTACT.sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  const list = faqs.filter((f) => f.question?.trim() && f.answer?.trim());
  if (!list.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: toDescription(f.answer, 1000) },
    })),
  };
}

type StayLike = {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  images?: string[];
  location?: string;
  guests?: string;
  bed?: string;
  pricePerNight?: string;
  amenities?: (string | { name: string })[];
};

/** A holiday home as schema.org VacationRental-style lodging. */
export function stayJsonLd(stay: StayLike) {
  const images = [stay.imageUrl, ...(stay.images ?? [])]
    .filter((u): u is string => !!u)
    .map((u) => absoluteUrl(u)!)
    .filter((u, i, all) => all.indexOf(u) === i)
    .slice(0, 8);
  const guests = parseInt(String(stay.guests ?? ""), 10);
  const rooms = parseInt(String(stay.bed ?? ""), 10);
  const price = String(stay.pricePerNight ?? "").replace(/[^\d.]/g, "");
  const amenities = (stay.amenities ?? [])
    .map((a) => (typeof a === "string" ? a : a?.name))
    .filter(Boolean)
    .slice(0, 20);

  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${absoluteUrl(`/stays/${stay.id}`)}#lodging`,
    name: stay.title,
    url: absoluteUrl(`/stays/${stay.id}`),
    description: toDescription(stay.description, 300),
    image: images.length ? images : undefined,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: stay.location || "Goa",
      addressRegion: "Goa",
      addressCountry: "IN",
    },
    ...(price ? { priceRange: `From ₹${Number(price).toLocaleString("en-IN")} per night` } : {}),
    ...(Number.isFinite(guests) && guests > 0 ? { maximumAttendeeCapacity: guests } : {}),
    ...(Number.isFinite(rooms) && rooms > 0 ? { numberOfRooms: rooms } : {}),
    ...(amenities.length
      ? { amenityFeature: amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) }
      : {}),
    brand: { "@id": `${SITE_URL}/#organization` },
  };
}

export function articleJsonLd(post: {
  id: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  author?: string;
  date?: string;
}) {
  const published = post.date ? new Date(post.date) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: toDescription(post.excerpt),
    image: absoluteUrl(post.imageUrl) ? [absoluteUrl(post.imageUrl)] : undefined,
    url: absoluteUrl(`/blog/${post.id}`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.id}`),
    ...(published && !isNaN(published.getTime()) ? { datePublished: published.toISOString() } : {}),
    author: post.author ? { "@type": "Person", name: post.author } : { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
