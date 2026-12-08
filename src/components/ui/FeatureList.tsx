"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export type FeatureItem = {
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  body?: string;
  /** Small caption under the body (e.g. a CTA label). */
  meta?: string;
  href?: string;
  external?: boolean;
};

/**
 * Quiet feature list: a plain papaya stroke icon beside (one column) or above
 * (several columns) a Playfair title and sans body. No boxes, rules, circles or numbers;
 * whitespace does the separating. Hover only nudges the icon and the link arrow.
 */
export default function FeatureList({
  items,
  columns = 1,
  size = "md",
  className,
}: {
  items: FeatureItem[];
  columns?: 1 | 2 | 3 | 4;
  /** @deprecated numbers are no longer shown */
  numbered?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const cols = {
    1: "grid-cols-1 gap-y-8",
    2: "grid-cols-1 sm:grid-cols-2 gap-y-10",
    3: "grid-cols-1 md:grid-cols-3 gap-y-10",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10",
  }[columns];
  const titleSize = {
    sm: "text-[19px] sm:text-[20px]",
    md: "text-[21px] sm:text-[22px]",
    lg: "text-[24px] sm:text-[26px]",
  }[size];
  const horizontal = columns === 1;

  return (
    <ul className={cn("grid gap-x-10 lg:gap-x-12", cols, className)}>
      {items.map((item, i) => {
        const Icon = item.icon;
        const inner = (
          <div className={cn("flex", horizontal ? "items-start gap-5" : "flex-col gap-4")}>
            {Icon && (
              <Icon
                className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-papaya)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                strokeWidth={1.4}
              />
            )}
            <div className="min-w-0">
              <h3 className={cn("flex items-center gap-2 font-display leading-snug text-[var(--color-ink)]", titleSize)}>
                {item.title}
                {item.href && (
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--color-muted)] transition-all duration-500 group-hover:text-[var(--color-papaya)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                )}
              </h3>
              {item.body && (
                <p className="mt-2 max-w-[48ch] font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)] break-words">
                  {item.body}
                </p>
              )}
              {item.meta && (
                <span className="mt-3 inline-block font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--color-papaya)]">
                  {item.meta}
                </span>
              )}
            </div>
          </div>
        );

        const rowClass = "group block h-full";

        return (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.9, delay: 0.08 * (i % 4), ease: EASE }}
          >
            {item.href ? (
              item.external || /^(https?:|mailto:|tel:)/.test(item.href) ? (
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={rowClass}
                >
                  {inner}
                </a>
              ) : (
                <Link href={item.href} className={rowClass}>
                  {inner}
                </Link>
              )
            ) : (
              <div className={rowClass}>{inner}</div>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
