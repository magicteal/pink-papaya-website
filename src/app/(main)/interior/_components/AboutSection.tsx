"use client";

import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;


/** One item per line → list. */
const lines = (v?: string) => (v ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

export default function AboutSection({ c }: { c: Record<string, string> }) {
  const LIST_ITEMS = lines(c.card2List);
  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-3">
          <MaskedHeading text={c.heading || "*About*"} className="pp-h2 text-[var(--color-ink)]" />
        </div>

        <div className="lg:col-span-9">
          <Reveal y={20}>
            <p className="font-display font-normal text-[var(--color-ink)] leading-[1.25] text-[clamp(1.5rem,2.6vw,2.5rem)]">
              {c.intro}
            </p>
          </Reveal>

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
            <Reveal delay={0.08} className="h-full">
              <div className="h-full rounded-[24px] bg-white p-7 sm:p-8">
                <h3 className="font-display text-[24px] text-[var(--color-ink)] mb-4">{c.card1Title}</h3>
                <p className="pp-lead !text-[15.5px]">{c.card1Body}</p>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="h-full">
              <div className="h-full rounded-[24px] bg-white p-7 sm:p-8">
                <h3 className="font-display text-[24px] text-[var(--color-ink)] mb-4">{c.card2Title}</h3>
                <motion.ul
                  initial="hidden"
                  data-pp-no-rv whileInView="show"
                  viewport={{ once: true }}
                  transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
                  className="flex flex-col divide-y divide-[var(--color-line)] mb-6"
                >
                  {LIST_ITEMS.map((item, i) => (
                    <motion.li
                      key={item}
                      variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}
                      className="flex items-baseline gap-4 py-3 font-sans text-[var(--color-ink-soft)] text-[15px]"
                    >
                      <span className="text-[12px] tracking-[0.14em] text-[var(--color-papaya)]">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
                {c.card2Closing && (
                  <p className="font-display text-[19px] text-[var(--color-ink)] leading-snug">{c.card2Closing}</p>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
