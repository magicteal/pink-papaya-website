"use client";

import * as React from "react";
import { cn } from "@/utils/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/ui/FaqAccordion";

type FAQItem = { question: string; answer: string };

export default function FAQ({
  className,
  title = "FAQs",
  description,
  faqs = [],
  tone = "sand",
}: {
  className?: string;
  title?: string;
  description?: string;
  /** Kept for backwards compatibility; eyebrow badges are no longer shown. */
  badgeText?: string;
  faqs?: FAQItem[];
  tone?: "sand" | "paper";
}) {
  return (
    <section
      id="faq"
      className={cn("pp-section", tone === "sand" ? "bg-[var(--color-sand)]" : "bg-white", className)}
    >
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <SectionHeading title={title} description={description} />
        </div>
        <div className="lg:col-span-7">
          {faqs.length > 0 ? (
            <FaqAccordion faqs={faqs} tone={tone} />
          ) : (
            <p className="pp-lead py-6">No FAQs added yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
