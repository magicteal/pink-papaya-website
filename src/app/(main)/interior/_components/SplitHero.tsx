"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Splits a heading into one line per sentence, keeping *accent* phrases. */
function toSentences(title: string) {
  let accent = false;
  return title
    .trim()
    .replace(/\.\s+/g, ".\n")
    .split("\n")
    .map((line) =>
      line
        .split(/(\*)/)
        .map((part) => {
          if (part === "*") {
            accent = !accent;
            return null;
          }
          return part ? { text: part, accent } : null;
        })
        .filter((p): p is { text: string; accent: boolean } => p !== null)
    )
    .filter((l) => l.length > 0);
}

/**
 * Framed hero for the interior pages. Desktop: copy on an ink panel beside the photo, so
 * square project photos stay sharp. Phones and tablets: copy over the full-frame photo.
 */
export default function SplitHero({
  title,
  image,
  imageAlt,
  above,
  children,
}: {
  title: string;
  image: string;
  imageAlt: string;
  /** Small content above the heading (back link). */
  above?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const sentences = toSentences(title);

  return (
    <section className="bg-white pt-[88px] sm:pt-[100px] lg:pt-[112px] px-3 sm:px-5 lg:px-7 pb-3 sm:pb-5 lg:pb-7 lg:h-[100dvh] lg:min-h-[700px] lg:max-h-[1100px] lg:flex lg:flex-col">
      <motion.div
        ref={ref}
        initial={{ clipPath: "inset(4% 3% 4% 3% round 40px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        transition={{ duration: 1.4, ease: EASE }}
        className="relative flex min-h-[calc(100svh-112px)] sm:min-h-[680px] lg:min-h-0 lg:flex-1 overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[var(--color-ink)]"
      >
        <div className="absolute inset-0 lg:left-1/2 overflow-hidden bg-[var(--color-ink-deep)]">
          <motion.div style={{ y: imgY }} className="absolute inset-[-2%_0_-8%_0]">
            <div className="absolute inset-0 pp-kenburns">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized={isPreOptimizedMedia(image)}
                className="object-cover"
              />
            </div>
          </motion.div>
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,35,43,0.3) 0%, rgba(14,35,43,0.2) 22%, rgba(14,35,43,0.74) 52%, rgba(14,35,43,0.94) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 flex w-full flex-col justify-end lg:justify-center lg:w-1/2 px-6 pt-6 pb-[68px] sm:px-12 sm:pt-10 sm:pb-20 lg:py-10 lg:px-[clamp(2.5rem,4.5vw,5.5rem)]">
          {above}
          <h1
            aria-label={title.replace(/\*/g, "")}
            className={cn(
              "pp-display pp-on-dark !text-white !leading-[1.1] lg:!text-[clamp(2rem,3.25vw,3.75rem)]",
              // Several sentences: sized so each one keeps to a single line on phones.
              sentences.length > 1 ? "!text-[clamp(1.4rem,7.1vw,3.2rem)]" : "!text-[clamp(2.3rem,10vw,3.6rem)]"
            )}
          >
            {sentences.map((parts, i) => (
              <span key={i} aria-hidden className="block overflow-hidden pb-[0.14em] -mb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.45 + i * 0.12, ease: EASE }}
                >
                  {parts.map((p, j) => (p.accent ? <em key={j}>{p.text}</em> : <span key={j}>{p.text}</span>))}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease: EASE }}
          >
            {children}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
