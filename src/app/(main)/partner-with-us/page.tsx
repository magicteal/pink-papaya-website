import PartnerClient from "./PartnerClient";
import { getCmsSections } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";
import { bannerPhotosOrProperties, getPropertyPhotos } from "@/lib/propertyPhotos";

/** Stock photo the "why partner" block shipped with; a real listing photo replaces it. */
const STOCK_WHY_IMAGE = "/media/partner/host-care.jpg";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return pageMetadata({
    path: "/partner-with-us",
    cmsSlug: "partner",
    title: "Partner With Us · Holiday Home Management",
    description: "List your villa or apartment with Pink Papaya. We design, manage and market holiday homes in Goa so owners earn more with zero hassle.",
    image: "/images/partner-hero.jpg"
  });
}

export default async function PartnerWithUsPage() {
  const cms = await getCmsSections("partner");
  // Only Pink Papaya's own property photos on this page: swap the stock defaults for listing photos.
  const [ctaPhotos, [whyPhoto]] = await Promise.all([
    bannerPhotosOrProperties(cms.cta?.photos),
    !cms.why?.image || cms.why.image === STOCK_WHY_IMAGE ? getPropertyPhotos(1, 1200) : Promise.resolve([] as string[]),
  ]);
  const why = whyPhoto ? { ...cms.why, image: whyPhoto } : cms.why;
  const cta = { ...cms.cta, photos: ctaPhotos };
  return <PartnerClient hero={cms.hero} stats={cms.stats} why={why} cta={cta} />;
}
