"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Splits a heading into words and lifts each one out of a clipping mask.
 * Wrap a phrase in *asterisks* to render it as the italic papaya accent,
 * e.g. "Explore *stays*".
 */
export function MaskedHeading({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  onDark = false,
  animateOnMount = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  onDark?: boolean;
  animateOnMount?: boolean;
}) {
  // Tokenise into words, remembering which ones sit inside *…*.
  const tokens: { word: string; accent: boolean }[] = [];
  let accent = false;
  text.split(/(\*)/).forEach((part) => {
    if (part === "*") {
      accent = !accent;
      return;
    }
    part
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => tokens.push({ word: w, accent }));
  });

  const MotionTag = motion[Tag];
  const trigger = animateOnMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-12%" } };

  return (
    <MotionTag
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      className={cn(onDark && "pp-on-dark", className)}
      aria-label={text.replace(/\*/g, "")}
    >
      {tokens.map((t, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 2 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {t.accent ? <em>{t.word}</em> : t.word}
          </motion.span>
          {i < tokens.length - 1 ? " " : null}
        </span>
      ))}
    </MotionTag>
  );
}

/** Italicise the last word unless the title already marks an accent with *…*. */
export function accentLast(title: string) {
  if (title.includes("*")) return title;
  const t = title.trim();
  return t.includes(" ") ? t.replace(/(\S+)$/, "*$1*") : t;
}

/** Eyebrow + masked heading + optional lead, with consistent spacing. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
  className,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "flex gap-6",
        center ? "flex-col items-center text-center" : "flex-row flex-wrap items-end justify-between gap-x-6 gap-y-4",
        className
      )}
    >
      <div className={cn("flex flex-col", center ? "items-center max-w-2xl" : "max-w-2xl")}>
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.6, ease: EASE }}
            className={cn("pp-eyebrow mb-5", center && "pp-eyebrow--center", onDark && "!text-[#F2C3AE]")}
          >
            {eyebrow}
          </motion.span>
        )}
        <MaskedHeading
          text={accentLast(title)}
          onDark={onDark}
          className={cn("pp-h2", onDark && "!text-white")}
        />
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className={cn("pp-lead mt-5 max-w-xl", onDark && "!text-white/75")}
          >
            {description}
          </motion.p>
        )}
      </div>
      {action && (
        <motion.div
          initial={{ opacity: 0 }}
          data-pp-no-rv whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
