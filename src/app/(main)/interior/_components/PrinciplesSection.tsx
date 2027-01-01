"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MaskedHeading, accentLast } from "@/components/ui/SectionHeading";
import { bannerPhotos } from "@/lib/cms/bannerPhotos";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { toLines } from "@/lib/interiorText";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const HOLD = 5; // seconds each principle stays up
const DEFAULT_PHOTOS = ["/images/partner-hero.jpg", "/images/the-fieldhouse.jpg", "/images/la-amore.jpg", "/images/sempre.jpg"];

/** Oversized line of phrases that slides sideways as the page scrolls. */
function DriftLine({ title, phrases }: { title?: string; phrases: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  if (!phrases.length) return null;
  return (
    <div ref={ref} data-pp-no-rv className="mt-12 sm:mt-16 lg:mt-24 overflow-hidden">
      <div className="sr-only">
        <h3>{title}</h3>
        <p>{phrases.join(", ")}</p>
      </div>
      <motion.div aria-hidden style={{ x }} className="flex w-max items-center whitespace-nowrap">
        {[...phrases, ...phrases, ...phrases].map((p, i) => (
          <span
            key={i}
            className={cn(
              "pr-[0.7em] font-display text-[clamp(2.4rem,6.4vw,6.2rem)] leading-[1.25] tracking-[-0.02em]",
              i % 2 ? "text-white" : "italic text-[#F2C3AE]"
            )}
          >
            {p}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Dark chapter: each principle swaps the photo beside it. Advances by itself until the reader takes over. */
export default function PrinciplesSection({ c, hero }: { c: Record<string, string>; hero: Record<string, string> }) {
  const items = toLines(c.card2List).map((s) => s.replace(/\.$/, ""));
  const photos = bannerPhotos(c.principlePhotos) ?? DEFAULT_PHOTOS;
  const shown = photos.slice(0, Math.max(1, items.length));
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const auto = inView && !held && !reduced && items.length > 1;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), HOLD * 1000);
    return () => clearTimeout(t);
  }, [auto, active, items.length]);

  if (!items.length) return null;
  const pick = (i: number) => {
    setActive(i);
    setHeld(true);
  };

  return (
    <section className="overflow-hidden bg-[var(--color-ink)] pt-[clamp(3rem,5.5vw,6rem)] pb-[clamp(2rem,3.5vw,3.5rem)]">
      <div ref={ref} data-pp-no-rv className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-20 items-center">
        <div className="contents lg:block lg:col-span-7">
          <MaskedHeading text={accentLast(c.card2Title ?? "")} onDark className="pp-h2 !text-white" />
          <ul className="order-3 lg:mt-12" onMouseLeave={() => setHeld(false)}>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <li key={item} className="relative border-t border-white/15 last:border-b">
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    onClick={() => pick(i)}
                    className="block w-full py-4 sm:py-5 lg:py-6 text-left"
                  >
                    <span
                      className={cn(
                        "block font-display text-[clamp(1.25rem,2.3vw,2.1rem)] leading-snug transition-[color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        on ? "sm:translate-x-4 text-white" : "text-white/55"
                      )}
                    >
                      {item}
                    </span>
                  </button>
                  {on && (
                    <motion.span
                      key={`${active}-${auto}`}
                      aria-hidden
                      className="absolute inset-x-0 -top-px h-px origin-left bg-[#F2C3AE]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={auto ? { duration: HOLD, ease: "linear" } : { duration: 0.8, ease: EASE }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
          {c.card2Closing && (
            <p className="order-4 lg:mt-10 max-w-[460px] font-sans text-[16px] lg:text-[17px] leading-relaxed text-white/75">{c.card2Closing}</p>
          )}
        </div>

        <div className="relative order-2 lg:order-none lg:col-span-5 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[var(--color-ink-deep)]">
          {shown.map((src, i) => {
            const on = i === active % shown.length;
            return (
              <motion.div
                key={src + i}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 1.08 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  data-pp-no-px
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  unoptimized={isPreOptimizedMedia(src)}
                  className="object-cover"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      <DriftLine title={hero.col2Title} phrases={toLines(hero.col2List)} />
    </section>
  );
}
