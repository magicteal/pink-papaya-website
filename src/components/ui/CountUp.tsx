"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

/** Counts up the leading number of a stat ("50k+", "4.9") once it scrolls into view. */
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const match = value.match(/^(\d+(?:\.\d+)?)(\D*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || target === null || hasAnimated.current) return;
    hasAnimated.current = true;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals) + suffix),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, target, decimals, suffix, value]);

  return (
    <span
      ref={ref}
      className={`lining-nums tabular-nums ${className || ""}`.trim()}
      aria-label={value}
    >
      {target === null ? value : display}
    </span>
  );
}
