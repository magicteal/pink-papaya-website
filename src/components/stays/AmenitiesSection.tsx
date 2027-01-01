"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AmenityIcon, parseAmenity } from "@/lib/amenityIcons";
import { MaskedHeading } from "@/components/ui/SectionHeading";

const INITIAL_SHOW = 12;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function AmenitiesSection({
  amenities = [],
}: {
  amenities?: (string | { name?: string; icon?: string })[];
}) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? amenities : amenities.slice(0, INITIAL_SHOW);
  const hasMore = amenities.length > INITIAL_SHOW;

  if (amenities.length === 0) return null;

  return (
    <section className="py-10 md:py-16">
      <div className="flex items-end justify-between gap-4">
        <MaskedHeading text="*Amenities*" className="pp-h3 !text-[clamp(1.85rem,3vw,2.6rem)] text-[var(--color-ink)]" />
        <span className="font-sans text-[13px] text-[var(--color-muted)]">{amenities.length} in total</span>
      </div>

      <motion.ul
        initial="hidden"
        data-pp-no-rv whileInView="show"
        viewport={{ once: true, margin: "-8%" }}
        transition={{ staggerChildren: 0.035 }}
        className="mt-6 sm:mt-8 grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3"
      >
        <AnimatePresence initial={false}>
          {visible.map((item, idx) => {
            const parsed = parseAmenity(item);
            return (
              <motion.li
                key={`${parsed.name}-${idx}`}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
                }}
                initial={idx >= INITIAL_SHOW ? { opacity: 0, y: 12 } : undefined}
                animate={idx >= INITIAL_SHOW ? { opacity: 1, y: 0, transition: { duration: 0.5, delay: (idx - INITIAL_SHOW) * 0.02, ease: EASE } } : undefined}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="group flex flex-col items-center justify-start gap-2 text-center sm:flex-row sm:text-left sm:gap-3.5 rounded-2xl border border-[var(--color-line)] bg-white px-1.5 py-3 sm:px-4 sm:py-3.5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-papaya)]/40"
              >
                <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-papaya)] transition-colors duration-300 group-hover:bg-[var(--color-papaya)] group-hover:text-white">
                  <AmenityIcon icon={parsed.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="font-sans text-[11.5px] sm:text-[14px] leading-tight sm:leading-snug text-[var(--color-ink-soft)] line-clamp-2 break-words">{parsed.name}</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="pp-btn pp-btn--ghost mt-6 sm:mt-8 w-full sm:w-auto justify-center"
        >
          {showAll ? "Show fewer" : `Show all ${amenities.length} amenities`}
        </button>
      )}
    </section>
  );
}
