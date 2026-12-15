"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { toLines } from "@/lib/interiorText";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const TILE_TITLE = "font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Statement whose words ink in as the reader scrolls past it. */
function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.55"] });
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <p
      ref={ref}
      data-pp-no-rv
      className="font-display text-[clamp(1.45rem,2.7vw,2.6rem)] leading-[1.3] tracking-[-0.01em] text-[var(--color-ink)]"
    >
      {reduced
        ? text
        : words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / (words.length + 2), (i + 3) / (words.length + 2)]}>
              {w}
            </Word>
          ))}
    </p>
  );
}

function Tile({ className, delay = 0, children }: { className?: string; delay?: number; children: React.ReactNode }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      data-pp-no-rv
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={cn("group relative isolate overflow-hidden rounded-[24px] sm:rounded-[28px]", className)}
    >
      {children}
    </motion.article>
  );
}

function TilePhoto({ src, sizes, className }: { src: string; sizes: string; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      unoptimized={isPreOptimizedMedia(src)}
      className={cn("object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]", className)}
    />
  );
}

export default function AboutSection({ c, hero }: { c: Record<string, string>; hero: Record<string, string> }) {
  const defines = toLines(c.card2List);
  const philosophy = toLines(hero.col2List);

  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-16">
          <div className="lg:col-span-3">
            <MaskedHeading text={c.heading || "*About*"} className="pp-h2" />
          </div>
          <div className="lg:col-span-9">
            <Statement text={c.intro ?? ""} />
          </div>
        </div>

        <div className="mt-9 sm:mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5">
          {/* Photo tile */}
          <Tile className="lg:col-span-7 min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] bg-[var(--color-ink-deep)] text-white">
            <TilePhoto src={c.photo1 || "/images/sunset-suite.png"} sizes="(max-width: 1024px) 100vw, 58vw" className="-z-10" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgba(14,35,43,0.92)] via-[rgba(14,35,43,0.3)] to-transparent" />
            <div className="flex h-full min-h-[inherit] flex-col justify-end p-6 sm:p-9">
              <h3 className={TILE_TITLE}>{hero.col1Title}</h3>
              <p className="mt-3 max-w-lg font-sans text-[15px] leading-relaxed text-white/85">{hero.col1Body}</p>
            </div>
          </Tile>

          {/* What defines our work */}
          <Tile delay={0.1} className="lg:col-span-5 bg-[var(--color-ink)] text-white">
            <div className="flex h-full flex-col p-6 sm:p-9">
              <h3 className={TILE_TITLE}>{c.card2Title}</h3>
              <ul className="mt-4 sm:mt-6 divide-y divide-white/15">
                {defines.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    data-pp-no-rv
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.09, ease: EASE }}
                    className="py-3.5 sm:py-4 font-sans text-[15px] leading-relaxed text-white/85"
                  >
                    {item.replace(/\.$/, "")}
                  </motion.li>
                ))}
              </ul>
              {c.card2Closing && (
                <p className="mt-auto pt-5 sm:pt-8 font-display italic text-[19px] sm:text-[21px] leading-snug text-[#F2C3AE]">
                  {c.card2Closing}
                </p>
              )}
            </div>
          </Tile>

          {/* Philosophy */}
          <Tile className="lg:col-span-5 bg-white border border-[var(--color-line)]/70">
            <div className="flex h-full flex-col p-6 sm:p-9">
              <h3 className={cn(TILE_TITLE, "text-[var(--color-ink)]")}>{hero.col2Title}</h3>
              <ul className="mt-5 lg:mt-auto lg:pt-10 flex flex-col gap-2 sm:gap-3">
                {philosophy.map((item) => (
                  <li key={item} className="font-display italic text-[clamp(1.35rem,2vw,1.85rem)] leading-snug text-[var(--color-papaya)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Tile>

          {/* Design & atmosphere: text beside a photo */}
          <Tile delay={0.1} className="lg:col-span-7 bg-white border border-[var(--color-line)]/70">
            <div className="grid h-full grid-cols-1 sm:grid-cols-2">
              <div className="order-2 sm:order-1 flex flex-col justify-center p-6 sm:p-9">
                <h3 className={cn(TILE_TITLE, "text-[var(--color-ink)]")}>{c.card1Title}</h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)]">{c.card1Body}</p>
              </div>
              <div className="relative order-1 sm:order-2 min-h-[220px] sm:min-h-[340px] overflow-hidden bg-[var(--color-ink-deep)]">
                <TilePhoto src={c.photo2 || "/images/garden-nook.png"} sizes="(max-width: 640px) 100vw, 30vw" />
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
