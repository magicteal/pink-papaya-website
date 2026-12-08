"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/utils/utils";

const CATEGORIES = [
  "All",
  "Coastal Living",
  "Interior Design",
  "Travel Trends",
  "Host Stories",
  "Destinations",
];

export default function CategoryFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("category") || "All";

  function select(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") params.delete("category");
    else params.set("category", cat);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div
      role="tablist"
      aria-label="Filter stories by collection"
      className="-mx-[5vw] px-[5vw] sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar snap-x"
    >
      {CATEGORIES.map((cat) => {
        const active = cat === current;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={active}
            onClick={() => select(cat)}
            className={cn(
              "relative shrink-0 snap-start rounded-full px-5 py-2.5 font-sans text-[13.5px] transition-colors duration-300 cursor-pointer",
              active ? "text-white" : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] bg-white border border-[var(--color-line)]"
            )}
          >
            {active && (
              <motion.span
                layoutId="blog-cat-pill"
                className="absolute inset-0 rounded-full bg-[var(--color-ink)]"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            <span className="relative">{cat === "All" ? "All Collections" : cat}</span>
          </button>
        );
      })}
    </div>
  );
}
