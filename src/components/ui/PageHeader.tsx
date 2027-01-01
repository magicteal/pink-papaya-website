"use client";

import { motion } from "motion/react";
import { MaskedHeading, accentLast } from "@/components/ui/SectionHeading";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Text-only page header for utility pages (blog, contact, policies). */
export default function PageHeader({
  title,
  description,
  meta,
  align = "left",
  className,
  children,
}: {
  title: string;
  description?: string;
  meta?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <header className={cn("relative overflow-hidden bg-[var(--color-sand)] pt-36 sm:pt-40 lg:pt-44 pb-14 sm:pb-20", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[var(--color-blush)] opacity-60 blur-3xl"
      />
      <div className={cn("pp-container relative flex flex-col", center ? "items-center text-center" : "items-start")}>
        <MaskedHeading
          as="h1"
          text={accentLast(title)}
          animateOnMount
          delay={0.15}
          className="pp-display text-[var(--color-ink)] max-w-5xl"
        />
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
            className="pp-lead mt-6 max-w-2xl"
          >
            {description}
          </motion.p>
        )}
        {meta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 font-sans text-[13px] text-[var(--color-muted)]"
          >
            {meta}
          </motion.div>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-8 w-full"
          >
            {children}
          </motion.div>
        )}
      </div>
    </header>
  );
}
