"use client";

import { useRef } from "react";
import Image from "next/image";
import SwipeDots from "@/components/ui/SwipeDots";
import { motion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

const DEFAULT_CURATORS = [
  { src: "/images/mishika.svg", name: "Mishika Chowdhary", role: "Founder" },
  { src: "/images/vani.svg", name: "Vanni Sharma", role: "Co-Founder" },
  { src: "/media/about/shikha.jpg", name: "Shikha Chowdhary", role: "Director & Interior Design" },
];

export default function CuratorsSection({ content }: { content?: Record<string, string> }) {
  const CURATORS = content
    ? [1, 2, 3]
        .filter((n) => content[`name${n}`])
        .map((n) => ({ src: content[`photo${n}`], name: content[`name${n}`], role: content[`role${n}`] }))
    : DEFAULT_CURATORS;
  const rowRef = useRef<HTMLDivElement>(null);
  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container">
        <SectionHeading title={content?.heading || "The *Curators*"} align="center" className="mb-6 sm:mb-12 md:mb-16" />
        <div
          ref={rowRef}
          className="flex sm:grid sm:grid-cols-3 gap-4 sm:gap-5 md:gap-7 -mx-[5vw] px-[18vw] overflow-x-auto snap-x snap-mandatory no-scrollbar sm:mx-auto sm:px-0 sm:overflow-visible sm:max-w-[720px]"
        >
          {CURATORS.map((p, i) => (
            <motion.figure
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: i * 0.12, ease: EASE }}
              className={`snap-center shrink-0 w-[64vw] sm:w-auto ${i === 1 ? "sm:mt-10" : ""}`}
            >
              <div className="group relative w-full overflow-hidden rounded-[18px] sm:rounded-[24px] bg-[var(--color-line)]" style={{ aspectRatio: "4 / 5" }}>
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 260px, 240px"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
              <figcaption className="mt-3 sm:mt-5 flex flex-col items-center text-center">
                <span className="font-display text-[17px] sm:text-[19px] text-[var(--color-ink)]">{p.name}</span>
                <span className="mt-1 font-sans text-[10.5px] sm:text-[12px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--color-muted)]">{p.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <SwipeDots rowRef={rowRef} count={CURATORS.length} label="curator" />
      </div>
    </section>
  );
}
