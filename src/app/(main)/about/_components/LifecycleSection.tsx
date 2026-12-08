"use client";

import { useRef } from "react";
import Link from "next/link";
import SwipeDots from "@/components/ui/SwipeDots";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

const PHASES = [
  {
    phase: "PHASE I",
    title: "Stays",
    body: "Escape for a break and soak up the atmosphere. Enjoy premium amenities and attentive service, so inviting you may prolong your visit.",
    cta: "DISCOVER STAYS",
    href: "/stays",
  },
  {
    phase: "PHASE II",
    title: "Reside",
    body: "Residences that adapt to your pace, from compact city pads to expansive beachfront retreats. Settle in long-term or transition between styles with ease.",
    cta: "DISCOVER RESIDE",
    href: "/stays",
  },
  {
    phase: "PHASE III",
    title: "Belong",
    body: "If a location captures your heart, consider ownership. Move in, or generate income by listing it with us. Our team manages every detail.",
    cta: "DISCOVER BELONG",
    href: "/partner-with-us",
  },
  {
    phase: "PHASE IV",
    title: "Design",
    body: "We design interiors that fuse regional character with contemporary comfort, curating bespoke furnishings, refined colour palettes, and layouts that elevate both functionality and aesthetics. We also offer styling for guest-ready spaces.",
    cta: "DISCOVER DESIGN",
    href: "/interior",
  },
];

export default function LifecycleSection({ content }: { content?: Record<string, string> }) {
  const items = content
    ? [1, 2, 3, 4]
        .filter((n) => content[`title${n}`])
        .map((n) => ({
          phase: `card-${n}`,
          title: content[`title${n}`],
          body: content[`body${n}`],
          cta: content[`cta${n}`],
          href: content[`href${n}`] || "/",
        }))
    : PHASES;
  const rowRef = useRef<HTMLOListElement>(null);
  return (
    <section className="bg-white pp-section">
      <div className="pp-container">
        <SectionHeading title={content?.heading || "Lifecycle of *Stay*"} className="mb-6 sm:mb-12 md:mb-16" />
        <motion.ol
          ref={rowRef}
          initial="hidden"
          data-pp-no-rv whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          transition={{ staggerChildren: 0.12 }}
          className="relative flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 -mx-[5vw] px-[5vw] scroll-px-[5vw] overflow-x-auto snap-x snap-mandatory no-scrollbar sm:mx-0 sm:px-0 sm:overflow-visible items-stretch"
        >
          {items.map((item) => (
            <motion.li
              key={item.phase}
              variants={{
                hidden: { opacity: 0, y: 32 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
              }}
              className="flex snap-start shrink-0 w-[80%] sm:w-auto"
            >
              <Link
                href={item.href}
                className="group relative flex flex-col w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[var(--color-sand)] p-6 md:p-8 min-h-[290px] sm:min-h-[420px] transition-colors duration-500 hover:bg-[var(--color-ink)]"
              >
                <div className="flex items-center justify-end">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink)] transition-all duration-500 group-hover:border-white/30 group-hover:text-white group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="mt-6 sm:mt-10 md:mt-14 font-display text-[clamp(2rem,3vw,2.6rem)] leading-[1.1] text-[var(--color-ink)] transition-colors duration-500 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-4 font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)] flex-1 transition-colors duration-500 group-hover:text-white/75">
                  {item.body}
                </p>
                <span className="mt-6 sm:mt-8 font-sans text-[12px] uppercase tracking-[0.16em] font-semibold text-[var(--color-papaya)] transition-colors duration-500 group-hover:text-[#F2C3AE]">
                    {item.cta}
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ol>
        <SwipeDots rowRef={rowRef} count={items.length} label="stage" />
      </div>
    </section>
  );
}
