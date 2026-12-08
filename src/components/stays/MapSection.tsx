"use client";

import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { placeIconFor } from "@/lib/placeIcons";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MapSection({
  mapUrl,
  nearbyPlaces = [],
  location,
}: {
  mapUrl?: string;
  nearbyPlaces?: { name: string; distance: string }[];
  location?: string;
}) {
  const fallbackMapUrl = location
    ? `https://maps.google.com/maps?q=${encodeURIComponent(location)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : null;
  const activeMapUrl = mapUrl || fallbackMapUrl;

  return (
    <section className="py-12 md:py-16">
      <MaskedHeading text="Where you'll *be*" className="pp-h3 !text-[clamp(1.85rem,3vw,2.6rem)] text-[var(--color-ink)]" />
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        className="pp-lead mt-3 flex items-center gap-2"
      >
        <MapPin className="w-4 h-4 text-[var(--color-papaya)]" strokeWidth={1.75} />
        {location || "Everything within easy reach"}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        data-pp-no-rv whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease: EASE }}
        className="mt-8 w-full h-[300px] sm:h-[380px] md:h-[440px] rounded-[24px] overflow-hidden border border-[var(--color-line)] bg-[var(--color-sand)]"
      >
        {activeMapUrl ? (
          <iframe
            title={`Map of ${location || "the stay"}`}
            src={activeMapUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "saturate(0.85)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[var(--color-muted)]">
            <MapPin size={20} />
            <p className="font-sans text-sm">Map not available</p>
          </div>
        )}
      </motion.div>

      {nearbyPlaces.length > 0 && (
        <motion.ul
          initial="hidden"
          data-pp-no-rv whileInView="show"
          viewport={{ once: true, margin: "-8%" }}
          transition={{ staggerChildren: 0.06 }}
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {nearbyPlaces.map((place, idx) => {
            const Icon = placeIconFor(place.name);
            return (
              <motion.li
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                }}
                className="group flex items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-white px-4 py-3.5 transition-colors duration-300 hover:border-[var(--color-papaya)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-blush)]/60 text-[var(--color-papaya)] transition-colors duration-300 group-hover:bg-[var(--color-papaya)] group-hover:text-white">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </span>
                <span className="flex-1 min-w-0 font-sans text-[14.5px] text-[var(--color-ink)] truncate">{place.name}</span>
                <span className="shrink-0 font-sans text-[12.5px] text-[var(--color-muted)]">{place.distance}</span>
              </motion.li>
            );
          })}
        </motion.ul>
      )}
    </section>
  );
}
