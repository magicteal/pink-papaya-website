"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import Magnetic from "@/components/ui/Magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

const DEFAULT_PHOTOS = [
  "/images/la-amore.jpg", "/images/stay-view.png", "/images/sempre.jpg", "/images/palm-terrace.png",
  "/images/mediterranean-villa.jpg", "/images/casa-sukriti.jpg", "/images/sunset-suite.png", "/images/garden-nook.png",
  "/images/the-fieldhouse.jpg", "/images/coastal-calm.png", "/images/luxury-villas.jpg", "/images/rooms-and-stay.jpg",
];

/** Deals the photos into three columns; a short list is repeated so every column stays full. */
function toColumns(photos: string[]): string[][] {
  let list = photos.filter((p) => typeof p === "string" && p.trim() !== "");
  if (list.length === 0) list = DEFAULT_PHOTOS;
  while (list.length < 6) list = [...list, ...list];
  const per = Math.ceil(list.length / 3);
  return [list.slice(0, per), list.slice(per, per * 2), list.slice(per * 2)].map((c) => (c.length ? c : list.slice(0, per)));
}

function PhotoColumn({
  images,
  reverse,
  duration,
  className = "",
}: {
  images: string[];
  reverse?: boolean;
  duration: number;
  className?: string;
}) {
  const doubled = [...images, ...images];
  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div
        className={`absolute inset-x-0 top-0 flex flex-col pp-marquee-y ${reverse ? "pp-marquee-y--rev" : ""}`}
        style={{ ["--pp-marquee-dur" as string]: `${duration}s` }}
      >
        {doubled.map((src, i) => (
          <div key={i} className="relative mb-3 aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[14px] sm:mb-4">
            <Image src={src} alt="" fill unoptimized={/^https?:/.test(src)} sizes="(max-width: 1024px) 33vw, 220px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Closing call-to-action: copy on an ink panel, beside columns of stay photography
 * that glide continuously up and down (never pausing), feathered at the edges.
 */
export default function CtaBanner({
  title,
  description,
  href,
  label,
  photos,
}: {
  title: string;
  description?: string;
  href: string;
  label: string;
  /** Photos for the gliding columns (from the CMS); defaults to the house set. */
  photos?: string[];
}) {
  const COLUMNS = toColumns(photos ?? DEFAULT_PHOTOS);
  return (
    <section className="bg-white pp-section">
      <div className="pp-container">
        <motion.div
          initial={{ clipPath: "inset(6% 4% 6% 4% round 40px)", opacity: 0.6 }}
          data-pp-no-rv whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.3, ease: EASE }}
          className="relative isolate grid overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[var(--color-ink-deep)] lg:grid-cols-[1.1fr_1fr] lg:h-[clamp(460px,38vw,560px)]"
        >
          {/* Soft light behind the copy */}
          <div aria-hidden className="pp-drift absolute left-[8%] top-[30%] -z-10 h-72 w-72 rounded-full bg-[var(--color-papaya)]/[0.14] blur-[90px]" />

          <div className="relative flex flex-col justify-center px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-0">
            <MaskedHeading text={title} onDark className="pp-h2 !text-white max-w-[15ch]" />
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                className="mt-5 max-w-md font-sans text-base leading-relaxed text-white/70 md:text-[17px]"
              >
                {description}
              </motion.p>
            )}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              className="mt-9"
            >
              <Magnetic>
                <Link href={href} className="pp-btn pp-btn--primary">
                  {label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* Gliding photo columns */}
          <div aria-hidden className="pp-fade-y relative grid h-[340px] grid-cols-2 gap-3 px-4 sm:h-[420px] sm:grid-cols-3 sm:gap-4 sm:px-6 lg:h-full lg:pl-0 lg:pr-6">
            <PhotoColumn images={COLUMNS[0]} duration={46} />
            <PhotoColumn images={COLUMNS[1]} duration={54} reverse />
            <PhotoColumn images={COLUMNS[2]} duration={50} className="hidden sm:block" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
