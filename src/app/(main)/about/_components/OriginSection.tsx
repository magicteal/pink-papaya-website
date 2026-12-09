"use client";

import { motion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";

const DEFAULT_ITEMS = [
  {
    label: "01 / Foundation",
    body: "Pink Papaya Stays began in Goa in 2021 with a simple idea: vacation homes deserved better management. We set out to bring professionalism, reliability, and attentive care to an industry where homeowners often had to compromise.",
  },
  {
    label: "02 / Our Approach",
    body: "We combine modern technology with experienced local teams to deliver thoughtful, hands-on property management. Every home is maintained to high standards, beautifully presented, and cared for with attention to detail.",
  },
  {
    label: "03 / Our Commitment",
    body: "For homeowners, our focus is on maximising rental income, protecting their investment, and making ownership effortless. For guests, it's about exceptional homes, seamless service, and stays worth returning to.",
  },
  {
    label: "04 / Our Vision",
    body: "What began in Goa is growing into a hospitality brand built on trust, quality, and a more considered approach to hospitality. Our ambition is to make every property we manage a better investment and every stay a memorable experience.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function OriginSection({ content }: { content?: Record<string, string> }) {
  const ITEMS = content
    ? [1, 2, 3, 4]
        .filter((n) => content[`title${n}`] || content[`body${n}`])
        .map((n, i) => ({ label: `${String(i + 1).padStart(2, "0")} / ${content[`title${n}`]}`, body: content[`body${n}`] }))
    : DEFAULT_ITEMS;
  return (
    <section className="bg-white pp-section">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <SectionHeading title={content?.heading || "The *Origin*"} />
        </div>
        <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 sm:gap-y-12">
          {ITEMS.map((item, i) => {
            const [num, label] = item.label.split(" / ");
            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: EASE }}
                className="relative pt-6"
              >
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  data-pp-no-rv whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.15 + (i % 2) * 0.12, ease: EASE }}
                  className="absolute left-0 top-0 h-px w-full origin-left bg-[var(--color-line)]"
                />
                <div className="flex items-baseline gap-3 mb-2.5 sm:mb-4">
                  <span className="font-display lining-nums tabular-nums text-[1.75rem] sm:text-[2.4rem] leading-none text-[var(--color-papaya)]">{num}</span>
                  <h3 className="font-display text-[20px] sm:text-[22px] text-[var(--color-ink)]">{label}</h3>
                </div>
                <p className="pp-lead !text-[15.5px]">{item.body}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
