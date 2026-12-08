"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin papaya bar under the navbar that tracks how far the reader is through the page. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-[var(--color-papaya)]"
    />
  );
}
