import HeroSection from "./_components/HeroSection";
import OriginSection from "./_components/OriginSection";
import ManagedStaysSection from "./_components/ManagedStaysSection";
import CuratedHomesSection from "./_components/CuratedHomesSection";
import LifecycleSection from "./_components/LifecycleSection";
import CuratorsSection from "./_components/CuratorsSection";
import CTASection from "./_components/CTASection";
import { getCmsSections } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return pageMetadata({
    path: "/about",
    cmsSlug: "about",
    title: "About Us",
    description: "Meet Pink Papaya Stays: a Goa hospitality and design studio creating calm, beautifully kept holiday homes for guests and homeowners alike."
  });
}

export default async function AboutPage() {
  const cms = await getCmsSections("about");
  return (
    <div className="min-h-screen bg-white">
      <HeroSection content={cms.intro} />
      <OriginSection content={cms.origin} />
      <ManagedStaysSection content={cms.managed} />
      <CuratedHomesSection content={cms.curated} />
      <LifecycleSection content={cms.lifecycle} />
      <CuratorsSection content={cms.curators} />
      <CTASection content={cms.cta} />
    </div>
  );
}
