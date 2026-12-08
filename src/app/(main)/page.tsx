import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import ExploreStaysGrid from "@/components/home/ExploreStaysGrid";
import TrendingDestinations from "@/components/home/TrendingDestinations";
import RoomsAndStay from "@/components/home/RoomsAndStay";
import LeisureHighlights from "@/components/home/LeisureHighlights";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import InstagramFeed from "@/components/home/InstagramFeed";
import { getCmsPublicContent } from "@/lib/cms/store";
import { readStays } from "@/lib/staysStore";
import { getCmsSections } from "@/lib/cms/content";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, organizationJsonLd, websiteJsonLd, faqJsonLd, SITE_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/",
    cmsSlug: "home",
    title: "Pink Papaya Stays | Boutique villas & holiday homes in Goa",
    description: SITE_DESCRIPTION,
  });
}

export default async function Home() {
  const sections = await getCmsSections("home");
  let cms: any = null;
  try {
    cms = await getCmsPublicContent("home");
  } catch {
    cms = null;
  }

  // Hero slider: the CMS hero image first, then the CMS slider photos
  // (or, if none are chosen, the lead photo of a few stays).
  const chosenSlides = (sections.hero?.slides ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  let slides: string[] = chosenSlides.slice(0, 5);
  if (slides.length === 0) try {
    const stays = await readStays();
    slides = stays
      .map((s: any) => s.imageUrl || s.images?.[0])
      .filter((u: unknown): u is string => typeof u === "string" && u.trim() !== "" && !u.includes("placeholder"))
      .slice(0, 5);
  } catch {
    slides = [];
  }

  const hero = cms?.sections?.hero ?? null;
  const heroBg =
    hero?.backgroundUrl &&
    !hero.backgroundUrl.includes("frames-for-your-heart") &&
    !hero.backgroundUrl.includes("8640d142-0953-47f0-848b-a37f413adce1")
      ? hero.backgroundUrl
      : "/media/hero/hero-beach.jpg";

  const faqContent = sections.faq ?? {};
  const homeFaqs = [1, 2, 3, 4, 5, 6]
    .map((n) => ({ question: (faqContent[`q${n}`] ?? "").trim(), answer: faqContent[`a${n}`] ?? "" }))
    .filter((f) => f.question);

  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(homeFaqs)]} />
      <HomeHero
        content={{
          title: hero?.title,
          description: hero?.description,
          ctaLabel: hero?.ctaLabel,
          backgroundUrl: heroBg,
        }}
      slides={slides}
      />
      <ExploreStaysGrid content={cms?.sections?.explore_stays} />

      <TrendingDestinations content={sections.trending} />

      {/* Rooms & stay Section */}
      <RoomsAndStay content={cms?.sections?.rooms_and_stay} />

      {/* Leisure Section */}
      <LeisureHighlights content={cms?.sections?.leisure_highlights} />

      <TestimonialsSection content={cms?.sections?.testimonials} />
      
      {/* FAQ Section */}
      <FAQSection content={sections.faq} />

      {/* Instagram Feed Section */}
      <InstagramFeed />
    </>
  );
}
