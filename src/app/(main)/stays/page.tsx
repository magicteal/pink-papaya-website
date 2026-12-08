import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import { readStays } from "@/lib/staysStore";
import { readLocations } from "@/lib/locationsStore";
import { readCollections } from "@/lib/collectionsStore";
import { readPropertyTypes } from "@/lib/propertyTypesStore";
import StaysGridWithFilters from "@/components/StaysGridWithFilters";
import { DEFAULT_PLACEHOLDER } from "@/utils/image";
import { getCmsPublicContent } from "@/lib/cms/store";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/stays",
    cmsSlug: "stays",
    title: "Villas & Holiday Homes in Goa",
    description:
      "Browse Pink Papaya's curated villas and holiday homes in Goa. Filter by location, property type and guests to find a stay made for rest and calm.",
  });
}

export default async function StaysPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await props.searchParams;
  const [stays, locations, collections, propertyTypes] = await Promise.all([
    readStays(),
    readLocations(),
    readCollections(),
    readPropertyTypes(),
  ]);

  let cms: any = null;
  try {
    cms = await getCmsPublicContent("stays");
  } catch {
    cms = null;
  }

  const hero = cms?.sections?.hero ?? null;
  const heroBg =
    hero?.backgroundUrl &&
    !hero.backgroundUrl.includes("placeholder") &&
    !hero.backgroundUrl.includes("photo-")
      ? hero.backgroundUrl
      : "/media/stays/stays-hero.jpg";

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pink Papaya stays",
    itemListElement: stays.slice(0, 50).map((st, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/stays/${st.id}`),
      name: st.title,
    })),
  };

  return (
    <>
      <JsonLd data={[listJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Stays", path: "/stays" }])]} />
      <HomeHero
        content={{
          title: hero?.title || "Our Stays",
          description:
            hero?.description ||
            "Curated spaces across Goa — crafted for comfort, style, and unforgettable moments.",
          backgroundUrl: heroBg,
        }}
      />
      <section className="pt-8 sm:pt-10 pb-[clamp(3rem,5vw,5rem)]">
        <div className="pp-container">
          <StaysGridWithFilters
            stays={stays}
            locations={locations}
            collections={collections}
            propertyTypes={propertyTypes}
          />
        </div>
      </section>
    </>
  );
}
