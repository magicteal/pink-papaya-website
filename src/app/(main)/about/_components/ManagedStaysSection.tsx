"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MonitorCheck, TrendingUp, ShieldCheck, ConciergeBell } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function Tile({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={cn(
        "group relative isolate overflow-hidden rounded-[28px] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(22,50,60,0.55)]",
        className
      )}
    >
      {children}
    </motion.article>
  );
}

/** Rising revenue line that draws itself when the tile enters the viewport. */
function RevenueChart() {
  const line = "M0 92 C 40 88, 60 70, 95 72 S 150 52, 185 50 S 245 28, 280 22 S 330 8, 360 6";
  return (
    <svg viewBox="0 0 360 100" className="h-24 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="pp-rev-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#C4704F" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C4704F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L360 100 L0 100 Z`}
        fill="url(#pp-rev-fill)"
        initial={{ opacity: 0 }}
        data-pp-no-rv whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.9 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--color-papaya)"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        data-pp-no-rv whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
      />
    </svg>
  );
}

const DEFAULTS: Record<string, string> = {
  heading: "Managed *Stays*",
  tile1Title: "Full-service management",
  tile1Body:
    "End-to-end marketing, guest communication, housekeeping, maintenance, and assistance with local permits and licensing.",
  tile1Image: "/images/host-care.jpg",
  tile2Title: "Revenue optimization",
  tile2Body: "Dynamic pricing and market insights to increase returns.",
  tile3Figure: "200+",
  tile3FigureLabel: "Point inspection",
  tile3Title: "Rigorous standards",
  tile3Body:
    "Each property passes a detailed 200+ point inspection and a careful selection process emphasizing personality, quality, and comfort before joining our portfolio.",
  tile4Title: "Concierge-level guest experience",
  tile4Body: "Seamless check-ins, responsive support, and curated local recommendations.",
  tile4Image: "/images/la-amore.jpg",
};

export default function ManagedStaysSection({ content }: { content?: Record<string, string> }) {
  const c = content ?? DEFAULTS;
  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container">
        <SectionHeading title={c.heading || DEFAULTS.heading} align="center" className="mb-6 sm:mb-10 md:mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5">
          {/* 1 — Full-service management: photo tile */}
          <Tile className="lg:col-span-7 min-h-[300px] sm:min-h-[360px] lg:min-h-[400px] bg-[var(--color-ink-deep)] text-white">
            <Image
              src={c.tile1Image || DEFAULTS.tile1Image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="-z-10 object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgba(14,35,43,0.92)] via-[rgba(14,35,43,0.35)] to-transparent" />
            <div className="flex h-full min-h-[inherit] flex-col justify-end p-6 sm:p-9">
              <MonitorCheck className="h-6 w-6 text-[#F2C3AE]" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">{c.tile1Title}</h3>
              <p className="mt-3 max-w-lg font-sans text-[15px] leading-relaxed text-white/80">{c.tile1Body}</p>
            </div>
          </Tile>

          {/* 2 — Revenue optimization: ink tile with a drawing chart */}
          <Tile delay={0.1} className="lg:col-span-5 bg-[var(--color-ink)] text-white">
            <div className="flex h-full flex-col p-6 sm:p-9">
              <TrendingUp className="h-6 w-6 text-[#F2C3AE]" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">{c.tile2Title}</h3>
              <p className="mt-3 max-w-sm font-sans text-[15px] leading-relaxed text-white/75">{c.tile2Body}</p>
              <div className="mt-auto pt-5 sm:pt-8">
                <RevenueChart />
              </div>
            </div>
          </Tile>

          {/* 3 — Rigorous standards: the 200+ figure leads */}
          <Tile className="lg:col-span-5 bg-white border border-[var(--color-line)]/70">
            <div className="flex h-full flex-col p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <p className="font-display lining-nums tabular-nums leading-none text-[var(--color-papaya)] text-[clamp(3.6rem,6vw,5.2rem)]">
                  <CountUp value={c.tile3Figure} />
                </p>
                <ShieldCheck className="h-6 w-6 text-[var(--color-papaya)]" strokeWidth={1.5} />
              </div>
              <p className="mt-2 font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {c.tile3FigureLabel}
              </p>
              <h3 className="mt-5 sm:mt-8 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-[var(--color-ink)]">
                {c.tile3Title}
              </h3>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)]">{c.tile3Body}</p>
            </div>
          </Tile>

          {/* 4 — Concierge: text beside a photo */}
          <Tile delay={0.1} className="lg:col-span-7 bg-white border border-[var(--color-line)]/70">
            <div className="grid h-full grid-cols-1 sm:grid-cols-2">
              <div className="order-2 sm:order-1 flex flex-col justify-center p-6 pt-5 sm:p-9">
                <ConciergeBell className="h-6 w-6 text-[var(--color-papaya)]" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-[var(--color-ink)]">
                  {c.tile4Title}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)]">{c.tile4Body}</p>
              </div>
              <div className="order-1 sm:order-2 relative min-h-[190px] sm:min-h-[240px] m-2.5 mb-0 sm:mb-2.5 overflow-hidden rounded-[18px] sm:rounded-[22px]">
                <Image
                  src={c.tile4Image || DEFAULTS.tile4Image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
