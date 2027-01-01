"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading, accentLast } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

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

/** Unboxed photo with its heading and copy beneath. */
function Story({
  title,
  body,
  photo,
  sizes,
  className,
  photoClassName,
}: {
  title?: string;
  body?: string;
  photo: string;
  sizes: string;
  className?: string;
  photoClassName?: string;
}) {
  return (
    <article className={className}>
      <motion.div
        initial={{ clipPath: "inset(12% 8% 12% 8% round 28px)", opacity: 0.4 }}
        data-pp-no-rv
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 1.3, ease: EASE }}
        className={cn("group relative overflow-hidden bg-[var(--color-line)]", photoClassName)}
      >
        <Image
          src={photo}
          alt=""
          fill
          sizes={sizes}
          unoptimized={isPreOptimizedMedia(photo)}
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </motion.div>
      {title && <MaskedHeading as="h3" text={accentLast(title)} className="pp-h2 !text-[clamp(1.7rem,2.7vw,2.5rem)] mt-5 sm:mt-8" />}
      {body && (
        <Reveal y={14} delay={0.15} duration={0.9}>
          <p className="pp-lead mt-3 sm:mt-4 max-w-[520px]">{body}</p>
        </Reveal>
      )}
    </article>
  );
}

export default function AboutSection({ c, hero }: { c: Record<string, string>; hero: Record<string, string> }) {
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

        <div className="mt-10 sm:mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-12 gap-x-6 lg:gap-x-20 gap-y-11 items-start">
          <Story
            title={hero.col1Title}
            body={hero.col1Body}
            photo={c.photo1 || "/images/casa-sukriti.jpg"}
            sizes="(max-width: 640px) 90vw, 55vw"
            className="sm:col-span-7"
            photoClassName="aspect-[4/3] sm:aspect-[8/7]"
          />
          <Story
            title={c.card1Title}
            body={c.card1Body}
            photo={c.photo2 || "/images/about-curated-home.jpg"}
            sizes="(max-width: 640px) 90vw, 40vw"
            className="sm:col-span-5 sm:mt-14 lg:mt-20"
            photoClassName="aspect-[4/3] sm:aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
