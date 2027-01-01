"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import ViewAllLink from "@/components/ui/ViewAllLink";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { DEFAULT_PLACEHOLDER } from "@/utils/image";

const EASE = [0.22, 1, 0.36, 1] as const;

// The whole grid starts together and the cards arrive strictly in order (1, 2, 3, 4);
// each photo settles from a zoom and the caption arrives last.
const STAGGER = 0.16;
const card: Variants = {
  hidden: { opacity: 0, x: 48, y: 48, rotate: 1.5 },
  show: (i: number) => ({ opacity: 1, x: 0, y: 0, rotate: 0, transition: { duration: 1.15, delay: i * STAGGER, ease: EASE } }),
};
const photo: Variants = {
  hidden: { scale: 1.3 },
  show: (i: number) => ({ scale: 1, transition: { duration: 1.6, delay: i * STAGGER, ease: EASE } }),
};
const caption: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.45 + i * STAGGER, ease: EASE } }),
};

type Stay = {
  id: string;
  title: string;
  imageUrl: string;
  images?: string[];
  location?: string;
};

type Destination = {
  name: string;
  image: string;
  stayCount: number;
  slug: string;
};

// Hand-curated destination data with authentic Goa images
const DESTINATION_IMAGES: Record<string, string> = {
  "Candolim": "/media/destinations/candolim.jpg",
  "Siolim": "/media/destinations/siolim.jpg",
  "Reis Magos": "/media/destinations/reis-magos.jpg",
  "Assagao": "https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?w=800&q=80",
  "Vagator": "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=800&q=80",
  "Calangute": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  "Aldona": "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
  "Anjuna": "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
  "Morjim": "https://images.unsplash.com/photo-1520942702018-0862200e6873?w=800&q=80",
  "Panjim": "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&q=80",
  "Marra": "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800&q=80",
  "Saipem": "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
  "Baga": "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
  "Parra": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
};

// Map variations of location names to canonical destination names
const LOCATION_ALIASES: Record<string, string> = {
  "saipem, candolim": "Candolim",
  "saipem": "Candolim",
  "reis magos": "Reis Magos",
  "parra": "Assagao",
  "marra": "Candolim",
  "central north": "Candolim",
  "central": "Candolim",
  "corjuem, aldona": "Aldona",
  "corjuem": "Aldona",
};

function normalizeLocation(loc: string): string {
  // Strip "Near ", "Central ", area suffixes like ", North Goa"
  let name = loc
    .replace(/^near\s+/i, "")
    .replace(/,?\s*north\s+goa$/i, "")
    .replace(/,?\s*south\s+goa$/i, "")
    .replace(/,?\s*goa$/i, "")
    .replace(/,\s*$/, "") // Strip trailing comma
    .trim();
  name = name || loc;

  // Check aliases (case-insensitive)
  const alias = LOCATION_ALIASES[name.toLowerCase()];
  if (alias) return alias;

  return name;
}

function slugify(str: string): string {
  return str.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default function TrendingDestinations({ content }: { content?: Record<string, string> }) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stays")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Stay[]) => {
        // Group stays by normalized location
        const locationMap = new Map<
          string,
          { count: number; image: string }
        >();

        data.forEach((stay) => {
          const rawLoc = stay.location || "Goa";
          const normalized = normalizeLocation(rawLoc);
          const existing = locationMap.get(normalized);

          if (existing) {
            existing.count += 1;
          } else {
            // Use the stay's own image as fallback, or our curated image
            const fallbackImage =
              stay.images?.[0] || stay.imageUrl || DEFAULT_PLACEHOLDER;
            const curatedImage = DESTINATION_IMAGES[normalized];
            locationMap.set(normalized, {
              count: 1,
              image: curatedImage || fallbackImage,
            });
          }
        });

        // Convert to array and sort by stay count (most stays first)
        const dests: Destination[] = Array.from(locationMap.entries())
          .map(([name, { count, image }]) => ({
            name,
            image,
            stayCount: count,
            slug: slugify(name),
          }))
          .sort((a, b) => b.stayCount - a.stayCount)
          .slice(0, 4); // Top 4 destinations only

        setDestinations(dests);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (!loading && destinations.length === 0) return null;

  return (
    <section className="relative bg-[var(--color-sand)] pp-section overflow-hidden">
      <div className="pp-container">
        <SectionHeading
          title={content?.heading || "Trending *destinations*"}
          className="mb-6 sm:mb-14"
          action={<ViewAllLink href={content?.linkHref || "/stays"} label={content?.linkLabel || "All locations"} />}
        />
      </div>

      {/* Mobile/tablet: swipeable row. Desktop: staggered 4-up editorial grid. */}
      <div className="lg:w-[90%] lg:max-w-[1440px] lg:mx-auto">
        <motion.div
          data-pp-no-rv
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 px-[5vw] lg:px-0"
        >
          {(loading ? Array.from({ length: 4 }) : destinations).map((d, i) => {
            const dest = d as Destination | undefined;
            const offset = i % 2 === 1 ? "lg:mt-16" : "";
            if (!dest) {
              return (
                <div
                  key={i}
                  className={`aspect-[3/4] rounded-[18px] sm:rounded-[24px] bg-white/60 animate-pulse ${offset}`}
                />
              );
            }
            return (
              <motion.div
                key={dest.slug}
                variants={card}
                custom={i}
                style={{ transformOrigin: "bottom left" }}
                className={offset}
              >
                <Link
                  href={`/stays?locs=${encodeURIComponent(dest.name)}`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[18px] sm:rounded-[24px] bg-[var(--color-ink-deep)]"
                >
                  <motion.div variants={photo} custom={i} className="absolute inset-0">
                  <Image
                    src={dest.image}
                    alt={`${dest.name}, Goa`}
                    fill
                    unoptimized={isPreOptimizedMedia(dest.image)}
                    sizes="(max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                  />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,35,43,0.85)] via-[rgba(14,35,43,0.15)] to-transparent transition-opacity duration-700 group-hover:opacity-90" />

                  <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white transition-all duration-500 group-hover:bg-white group-hover:text-[var(--color-ink)] group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

                  <motion.div variants={caption} custom={i} className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6">
                    <p className="flex items-center gap-1 sm:gap-1.5 font-sans text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/75">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> North Goa
                    </p>
                    <h3 className="mt-1.5 sm:mt-2 font-display text-white text-[20px] sm:text-[32px] leading-none">
                      {dest.name}
                    </h3>
                    <div className="mt-2.5 sm:mt-4 flex items-center gap-2 sm:gap-3">
                      <span className="h-px flex-1 bg-white/30 origin-left scale-x-50 transition-transform duration-700 group-hover:scale-x-100" />
                      <span className="font-sans text-[11.5px] sm:text-[13px] text-white/90">
                        {dest.stayCount} {dest.stayCount === 1 ? "Stay" : "Stays"}
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
