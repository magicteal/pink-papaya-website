import PartnerClient from "./PartnerClient";
import { getCmsSections } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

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
  return <PartnerClient hero={cms.hero} stats={cms.stats} why={cms.why} cta={cms.cta} />;
}
