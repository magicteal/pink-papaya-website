"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/utils";

type FaqItem = { question: string; answer: string };

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * FAQ shared across the site, in the site's original style: rows divided by hairlines,
 * sans-serif questions, and a thin outlined circle whose plus folds into a minus.
 */
export default function FaqAccordion({
  faqs,
  defaultOpen = 0,
  idPrefix = "faq",
}: {
  faqs: FaqItem[];
  defaultOpen?: number | null;
  /** Kept for API compatibility. */
  tone?: "sand" | "paper";
  idPrefix?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);

  return (
    <ul className="border-t border-[var(--color-line)]">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const id = `${idPrefix}-${idx}`;
        return (
          <motion.li
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.7, delay: Math.min(idx, 6) * 0.06, ease: EASE }}
            className="border-b border-[var(--color-line)]"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={id}
              className="group w-full flex items-center justify-between gap-6 py-6 text-left cursor-pointer"
            >
              <h3 className="font-sans text-[16px] sm:text-[18px] font-medium leading-snug text-[var(--color-ink)] transition-colors duration-300 group-hover:text-[var(--color-papaya-deep)]">
                {faq.question}
              </h3>
              <span
                aria-hidden
                className={cn(
                  "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                  isOpen
                    ? "border-[var(--color-ink)]"
                    : "border-[var(--color-line)] group-hover:border-[var(--color-ink)]/50"
                )}
              >
                <span className="absolute h-px w-3.5 bg-[var(--color-ink)]" />
                <span
                  className={cn(
                    "absolute h-3.5 w-px bg-[var(--color-ink)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "scale-y-0" : "scale-y-100"
                  )}
                />
              </span>
            </button>
            <div
              id={id}
              role="region"
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="pp-lead !text-[15px] sm:!text-[16px] whitespace-pre-line pb-7 pr-14 max-w-[72ch]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
