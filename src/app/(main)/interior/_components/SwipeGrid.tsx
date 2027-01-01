"use client";

import { Children, useRef } from "react";
import { motion } from "motion/react";
import SwipeDots from "@/components/ui/SwipeDots";
import { mosaicSpan } from "@/lib/interiorText";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Swipe row with dots on phones, two columns on tablets, a staggered 7/5 mosaic on desktop. */
export default function SwipeGrid({ children, label }: { children: React.ReactNode; label: string }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  return (
    <>
      <ul
        ref={rowRef}
        data-pp-no-rv
        className="flex sm:grid sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 -mx-[5vw] px-[5vw] scroll-px-[5vw] overflow-x-auto snap-x snap-mandatory no-scrollbar sm:mx-0 sm:px-0 sm:overflow-visible"
      >
        {items.map((child, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1, delay: (i % 2) * 0.1, ease: EASE }}
            className={cn(
              "relative snap-start shrink-0 w-[82%] sm:w-auto h-[430px] sm:h-[420px] lg:h-[clamp(420px,38vw,580px)]",
              items.length === 1 && "max-sm:w-full",
              items.length % 2 === 1 && i === items.length - 1 && "sm:col-span-2",
              mosaicSpan(i, items.length)
            )}
          >
            {child}
          </motion.li>
        ))}
      </ul>
      <SwipeDots rowRef={rowRef} count={items.length} label={label} />
    </>
  );
}
