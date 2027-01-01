"use client";

import React from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/ui/FaqAccordion";

const DEFAULT_FAQS = [
  {
    question: "How do I book a stay?",
    answer:
      "Booking is seamlessly handled through our secure online portal. Select your desired destination, choose your dates, and follow the curated checkout process to confirm your reservation. Our concierge team is also available for bespoke booking arrangements.",
  },
  {
    question: "What are check-in and check-out times?",
    answer:
      "Check-in begins from 2:00 PM onwards, and check-out is by 11:00 AM. Early arrivals and late departures are accommodated upon request, subject to villa availability.",
  },
  {
    question: "Is breakfast or food included?",
    answer:
      "Most stays feature private chefs or curated gourmet breakfast options upon request. Complimentary artisanal teas, organic coffee, and bespoke dining menus can be arranged prior to arrival.",
  },
  {
    question: "Can you manage my property or host with you?",
    answer:
      "Yes, we partner with discerning homeowners to manage, curate, and market extraordinary boutique residences. Explore our Partner With Us page or contact our acquisition team to learn more.",
  },
];

export default function FAQSection({ content }: { content?: Record<string, string> }) {
  const heading = content?.heading || "Frequently asked *questions*";
  const subtitle = content?.subtitle ?? "Quick answers to common questions about staying at Pink Papaya.";
  const ctaLabel = content?.ctaLabel || "CONTACT CONCIERGE";
  const ctaHref = content?.ctaHref || "/contact";

  // Questions 1–6 from the CMS; a blank question is hidden.
  const fromCms = content
    ? [1, 2, 3, 4, 5, 6]
        .map((n) => ({ question: (content[`q${n}`] ?? "").trim(), answer: content[`a${n}`] ?? "" }))
        .filter((f) => f.question)
    : [];
  const faqs = content ? fromCms : DEFAULT_FAQS;

  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <SectionHeading
            title={heading}
            description={subtitle || undefined}
          />
          <Reveal y={12} delay={0.3}>
            <Link href={ctaHref} className="pp-btn pp-btn--dark mt-8">
              {ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
