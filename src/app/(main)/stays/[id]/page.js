import Container from "@/components/Container";
import { getStayById, readStays } from "@/lib/staysStore";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";

// New Redesign Components
import StayGallery from "@/components/stays/StayGallery";
import BookingWidget from "@/components/stays/BookingWidget";
import AmenitiesSection from "@/components/stays/AmenitiesSection";
import MapSection from "@/components/stays/MapSection";
import RecommendedStaysCarousel from "@/components/stays/RecommendedStaysCarousel";
import ViewAllLink from "@/components/ui/ViewAllLink";
import { getCmsSections } from "@/lib/cms/content";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, stayJsonLd, faqJsonLd, breadcrumbJsonLd, toDescription } from "@/lib/seo";

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const stay = await getStayById(resolvedParams.id);

    if (!stay) {
        return { title: "Stay not found", robots: { index: false, follow: true } };
    }

    const where = !stay.location ? "Goa" : /goa/i.test(stay.location) ? stay.location : `${stay.location}, Goa`;
    return pageMetadata({
        path: `/stays/${stay.id}`,
        title: `${stay.title} · ${where}`,
        description:
            toDescription(stay.description || stay.aboutContent) ||
            `Book ${stay.title}, a Pink Papaya holiday home in ${where}. ${stay.guests ? `Sleeps ${stay.guests}.` : ""}`.trim(),
        image: stay.imageUrl,
    });
}

const DEFAULT_STAY_FAQS = [
    {
        question: "What time is check-in and check-out?",
        answer: "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out are available on request, subject to availability.",
    },
    {
        question: "Is breakfast included?",
        answer: "Yes. A complimentary breakfast is included with every stay, with vegetarian options available.",
    },
    {
        question: "Do you have Wi‑Fi?",
        answer: "High-speed Wi‑Fi is available throughout the property at no extra cost.",
    },
];

export default async function StayDetailPage({ params }) {
    const resolvedParams = await params;
    const [allStays, cms] = await Promise.all([readStays(), getCmsSections("stay-detail")]);
    const stay = allStays.find((s) => s.id === resolvedParams.id) ?? (await getStayById(resolvedParams.id));
    const copy = cms.sections ?? {};

    if (!stay) {
        return (
            <Container>
                <div className="pt-40 pb-24 text-center">
                    <h1 className="pp-h2 text-[var(--color-ink)]">Stay not <em>found</em></h1>
                    <Link href="/stays" className="pp-btn pp-btn--dark mt-8">
                        View all stays <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </Container>
        );
    }

    // Prioritize stays in the same location/category and cap at 8 lightweight items
    // so the page doesn't serialize 40+ full property payloads & 200+ images.
    const sameLocOrCat = [];
    const restStays = [];
    for (const s of allStays) {
        if (s.id === stay.id) continue;
        // Leave out listings that only have a stock photo (test entries).
        if (!s.imageUrl || String(s.imageUrl).includes("unsplash.com")) continue;
        if ((stay.location && s.location === stay.location) || (stay.category && s.category === stay.category)) {
            sameLocOrCat.push(s);
        } else {
            restStays.push(s);
        }
    }
    const otherStays = [...sameLocOrCat, ...restStays].slice(0, 8).map((s) => ({
        id: s.id,
        title: s.title,
        imageUrl: s.imageUrl,
        area: s.area,
        bed: s.bed,
        guests: s.guests,
        pricePerNight: s.pricePerNight,
        location: s.location,
    }));
    const paragraphs = (stay.aboutContent || stay.description || "").split('\n').filter(Boolean);
    const faqs = stay.faqs?.length ? stay.faqs : DEFAULT_STAY_FAQS;

    return (
        <div className="bg-white">
            <JsonLd
                data={[
                    stayJsonLd(stay),
                    faqJsonLd(faqs),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Stays", path: "/stays" },
                        { name: stay.title, path: `/stays/${stay.id}` },
                    ]),
                ]}
            />
            {/* Header & Gallery Section */}
            <StayGallery
                stayId={stay.id}
                title={stay.title}
                description={stay.description}
                location={stay.location}
                area={stay.area}
                bed={stay.bed}
                guests={stay.guests}
                brochureUrl={stay.brochureUrl}
                images={[stay.imageUrl, ...(stay.images || [])].filter((img, idx, self) => img && self.indexOf(img) === idx)}
            />

            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-10 lg:pt-14 pb-8">
                    {/* Main Content Column */}
                    <div className="lg:col-span-8 min-w-0">
                        {/* About Section */}
                        <section className="pb-12 md:pb-16">
                            <MaskedHeading text={copy.aboutHeading || "About this *stay*"} className="pp-h3 !text-[clamp(1.85rem,3vw,2.6rem)] text-[var(--color-ink)]" />
                            <div className="mt-6 space-y-5 max-w-[68ch]">
                                {paragraphs.map((paragraph, i) => (
                                    <Reveal key={i} y={14} delay={0.1 + i * 0.06}>
                                        <p className={i === 0 ? "pp-lead !text-[17px] sm:!text-[18px] !text-[var(--color-ink)]" : "pp-lead"}>{paragraph}</p>
                                    </Reveal>
                                ))}
                            </div>
                        </section>

                        <hr className="border-[var(--color-line)]" />

                        {/* Amenities Section */}
                        <AmenitiesSection amenities={stay.amenities} />

                        <hr className="border-[var(--color-line)]" />

                        {/* Location Section */}
                        <MapSection
                            mapUrl={stay.locationMapUrl}
                            nearbyPlaces={stay.nearbyPlaces}
                            location={stay.location}
                        />
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 order-first lg:order-last">
                        <BookingWidget pricePerNight={stay.pricePerNight} content={cms.booking} />
                    </div>
                </div>
            </Container>

            {/* FAQ Section */}
            <FAQ
                title={copy.faqHeading || "Frequently asked *questions*"}
                description={copy.faqDescription || undefined}
                faqs={faqs}
            />

            {/* Recommendations Section */}
            {otherStays.length > 0 && (
                <section className="pp-section overflow-hidden">
                    <Container>
                        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 mb-6 sm:mb-10 md:mb-12">
                            <MaskedHeading text={copy.recommendedHeading || "You might also *love*"} className="pp-h2 text-[var(--color-ink)]" />
                            <ViewAllLink href="/stays" label={copy.recommendedLinkLabel || "View all stays"} />
                        </div>
                        <RecommendedStaysCarousel stays={otherStays} />
                    </Container>
                </section>
            )}
        </div>
    );
}
