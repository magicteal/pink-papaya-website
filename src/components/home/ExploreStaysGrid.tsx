"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import StayCard from "@/components/StayCard";
import SectionHeading from "@/components/ui/SectionHeading";
import ViewAllLink from "@/components/ui/ViewAllLink";
import SwipeDots from "@/components/ui/SwipeDots";

type Stay = {
  id: string;
  title: string;
  imageUrl: string;
  area: string;
  bed: string;
  guests: string;
  pricePerNight?: string;
  location?: string;
  images?: string[];
  featuredOnHome?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Phones get a swipeable row of up to this many cards; desktop shows the first three. */
const MOBILE_COUNT = 6;
const DESKTOP_COUNT = 3;

export default function ExploreStaysGrid({
  content,
}: {
  content?: { heading?: string; description?: string };
}) {
  const [stays, setStays] = useState<Stay[]>([]);
  const [loading, setLoading] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/stays")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Stay[]) => {
        const featured = data.filter((s) => s.featuredOnHome !== false);
        setStays(featured.length > 0 ? featured : data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const shown = stays.slice(0, MOBILE_COUNT);
  const heading = content?.heading
    ? content.heading.includes("*")
      ? content.heading
      : content.heading.replace(/(\S+)$/, "*$1*")
    : "Explore *stays*";

  const rowClass =
    "flex md:grid md:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-[5vw] -mx-[5vw] px-[5vw] md:mx-0 md:px-0 no-scrollbar";
  const cellClass = "snap-start shrink-0 w-[84%] sm:w-[60%] md:w-auto";

  return (
    <section id="explore" className="bg-white pt-8 sm:pt-10 lg:pt-12 pb-[clamp(2.5rem,5vw,5rem)]">
      <div className="pp-container" style={{ maxWidth: 1400 }}>
        <SectionHeading
          title={heading}
          className="mb-5 sm:mb-8"
          action={<ViewAllLink href="/stays" />}
        />

        {loading ? (
          <div className={rowClass} data-pp-no-rv>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`${cellClass} rounded-[20px] border border-[var(--color-line)] overflow-hidden`}>
                <div className="aspect-[16/10] bg-[var(--color-sand)] animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-2/3 rounded bg-[var(--color-sand)] animate-pulse" />
                  <div className="h-3 w-1/3 rounded bg-[var(--color-sand)] animate-pulse" />
                  <div className="h-3 w-1/2 rounded bg-[var(--color-sand)] animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : shown.length > 0 ? (
          <>
            <motion.div
              ref={rowRef}
              initial="hidden"
              data-pp-no-rv
              whileInView="show"
              viewport={{ once: true, margin: "-8%" }}
              className={rowClass}
              aria-label="Featured stays"
            >
              {shown.map((s, i) => (
                <motion.div
                  key={s.id}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: (i % 3) * 0.12, ease: EASE } },
                  }}
                  className={`${cellClass} ${i >= DESKTOP_COUNT ? "md:hidden" : ""}`}
                >
                  <StayCard
                    title={s.title}
                    imageUrl={s.imageUrl}
                    images={s.images}
                    area={s.area}
                    bed={s.bed}
                    guests={s.guests}
                    pricePerNight={s.pricePerNight}
                    location={s.location}
                    href={`/stays/${s.id}`}
                    className="h-full"
                    variant="classic"
                    photoSwipe={false}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Phone-only position dots */}
            <SwipeDots rowRef={rowRef} count={shown.length} label="stay" className="md:hidden" />
          </>
        ) : (
          <p className="text-center text-[var(--color-muted)] py-10">No stays available right now.</p>
        )}
      </div>
    </section>
  );
}
