"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * Position dots for a horizontal swipe row (phones). Follows the row's scroll and
 * scrolls to a card when a dot is tapped. Pass the row element's ref.
 */
export default function SwipeDots({
  rowRef,
  count,
  label = "item",
  className = "sm:hidden",
  tone = "dark",
}: {
  rowRef: RefObject<HTMLElement | null>;
  count: number;
  label?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const kids = Array.from(el.children) as HTMLElement[];
        if (!kids.length) return;
        // The card whose centre is closest to the row's centre (or the last one at the end).
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setActive(kids.length - 1);
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        kids.forEach((k, i) => {
          const d = Math.abs(k.offsetLeft - el.offsetLeft + k.offsetWidth / 2 - mid);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        if (el.scrollLeft < 4) best = 0;
        setActive(best);
      });
    };
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      el.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [rowRef]);

  if (count < 2) return null;

  const goTo = (i: number) => {
    const el = rowRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const left = card.offsetLeft - el.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  };

  const on = tone === "dark" ? "bg-[var(--color-ink)]" : "bg-white";
  const off = tone === "dark" ? "bg-[var(--color-ink)]/20" : "bg-white/40";

  return (
    <div className={`mt-4 flex justify-center gap-1.5 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show ${label} ${i + 1} of ${count}`}
          aria-current={i === active}
          onClick={() => goTo(i)}
          className="flex h-6 items-center"
        >
          <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? `w-5 ${on}` : `w-1.5 ${off}`}`} />
        </button>
      ))}
    </div>
  );
}
