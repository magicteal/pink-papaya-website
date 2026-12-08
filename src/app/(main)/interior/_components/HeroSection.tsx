"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

/** One item per line → list. */
const lines = (v?: string) => (v ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

export default function HeroSection({ c }: { c: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="bg-white pt-24 sm:pt-28 lg:pt-32 pb-[clamp(2.5rem,4.5vw,4.5rem)]">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <MaskedHeading
            as="h1"
            text={c.title}
            animateOnMount
            delay={0.2}
            className="font-display text-[clamp(2.2rem,4vw,3.9rem)] leading-[1.08] text-[var(--color-ink)] max-w-[16ch]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="pp-lead mt-5 sm:mt-8 max-w-[460px]"
          >
            {c.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-7 sm:mt-10 pt-6 sm:pt-8 border-t border-[var(--color-line)] max-w-[560px]"
          >
            <div>
              <h2 className="font-display text-[20px] text-[var(--color-ink)] mb-2">{c.col1Title}</h2>
              <p className="font-sans text-[var(--color-ink-soft)] text-[14.5px] leading-relaxed">{c.col1Body}</p>
            </div>
            <div>
              <h2 className="font-display text-[20px] text-[var(--color-ink)] mb-2">{c.col2Title}</h2>
              <ul className="flex flex-col gap-1.5">
                {lines(c.col2List).map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-sans text-[var(--color-ink-soft)] text-[14.5px]">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-papaya)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
            className="mt-7 sm:mt-10"
          >
            <Link href={c.buttonHref || "/contact"} className="pp-btn pp-btn--dark">
              {c.buttonLabel || "Enquire Now"} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <motion.div
            initial={{ clipPath: "inset(14% 14% 14% 14% round 32px)", opacity: 0.3 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="relative w-full max-w-[560px] mx-auto overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[var(--color-sand)] aspect-[4/3] sm:aspect-[4/4] lg:aspect-[3/4]"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-6%_0]">
              <Image
                src={c.image}
                unoptimized={/^https?:/.test(c.image)}
                alt="Pink Papaya interior"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover pp-kenburns"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
