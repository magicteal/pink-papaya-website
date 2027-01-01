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
 * Hero for the interior pages: heading on white beside a tall rounded photo, always exactly one
 * screen tall. On phones and tablets the photo sits on top and takes whatever height the copy leaves.
 */
export default function InteriorHero({
  title,
  image,
  imageAlt,
  onPhoto,
  children,
}: {
  title: string;
  image: string;
  imageAlt: string;
  /** Small control pinned to the photo's top-left corner (back link). */
  onPhoto?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const sentences = toSentences(title);

  return (
    <section
      ref={ref}
      className="flex min-h-[100svh] flex-col bg-white pt-[88px] pb-5 max-sm:[@media(max-height:600px)]:pt-[80px] max-sm:[@media(max-height:600px)]:pb-3 sm:pt-[100px] sm:pb-8 lg:h-[100dvh] lg:min-h-[560px] lg:max-h-[1200px] lg:pt-[112px] lg:pb-7"
    >
      <div className="pp-container flex flex-1 flex-col gap-5 max-sm:[@media(max-height:600px)]:gap-3 sm:gap-8 lg:min-h-0 lg:grid lg:grid-cols-2 lg:gap-[clamp(2.5rem,4.5vw,5rem)]">
        <motion.div
          initial={{ clipPath: "inset(10% 10% 10% 10% round 32px)", opacity: 0.3 }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="relative min-h-[130px] max-sm:[@media(max-height:600px)]:min-h-[96px] flex-1 overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[var(--color-sand)] lg:order-2 lg:min-h-0"
        >
          <motion.div style={{ y: imgY }} className="absolute inset-[-2%_0_-8%_0]">
            <div className="absolute inset-0 pp-kenburns">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1024px) 92vw, 45vw"
                unoptimized={isPreOptimizedMedia(image)}
                className="object-cover object-[center_65%]"
              />
            </div>
          </motion.div>
          {onPhoto && <div className="absolute left-3 top-3 sm:left-5 sm:top-5">{onPhoto}</div>}
        </motion.div>

        <div className="flex flex-col lg:min-h-0 lg:justify-center">
          <h1
            aria-label={title.replace(/\*/g, "")}
            className={cn(
              "pp-display !leading-[1.1]",
              // Several sentences: sized so each keeps to one line. Also capped by screen height on desktop.
              sentences.length > 1
                ? "!text-[clamp(1.4rem,7.6vw,3.4rem)] lg:!text-[clamp(1.9rem,min(3.7vw,7.2vh),3.9rem)]"
                : "!text-[clamp(2.2rem,9.5vw,3.8rem)] lg:!text-[clamp(2.4rem,min(4.8vw,9vh),4.6rem)]"
            )}
          >
            {sentences.map((parts, i) => (
              <span key={i} aria-hidden className="block overflow-hidden pb-[0.14em] -mb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: EASE }}
                >
                  {parts.map((p, j) => (p.accent ? <em key={j}>{p.text}</em> : <span key={j}>{p.text}</span>))}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
