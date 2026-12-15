"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Layers, Sofa, ClipboardCheck, MonitorSmartphone, MessagesSquare, Sparkles } from "lucide-react";
import SectionHeading, { MaskedHeading } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { SERVICE_EVENT } from "@/lib/interiorText";

const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS = [Layers, Sofa, ClipboardCheck, MonitorSmartphone, MessagesSquare, Sparkles];

export default function ServicesSection({ c }: { c: Record<string, string> }) {
  const services = ICONS.map((Icon, i) => ({ Icon, title: (c[`service${i + 1}`] ?? "").trim() })).filter((s) => s.title);
  const photo = c.image || "/images/palm-terrace.png";

  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
        <div className="lg:col-span-7 lg:order-2 flex flex-col justify-center">
          <SectionHeading title={c.heading || "*Services*"} description={c.description || undefined} className="mb-5 sm:mb-8" />
          <ul className="border-t border-[var(--color-line)]">
            {services.map(({ Icon, title }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 18 }}
                data-pp-no-rv
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
                className="border-b border-[var(--color-line)]"
              >
                <a
                  href="#enquire"
                  aria-label={`Enquire about ${title}`}
                  onClick={() => window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: title }))}
                  className="group flex items-center gap-4 sm:gap-6 py-4 sm:py-5"
                >
                  <Icon className="h-6 w-6 shrink-0 text-[var(--color-papaya)]" strokeWidth={1.4} />
                  <span className="min-w-0 flex-1 font-display text-[19px] sm:text-[clamp(1.35rem,1.9vw,1.7rem)] leading-snug text-[var(--color-ink)] transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-[var(--color-papaya)]">
                    {title}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink)] transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--color-papaya)] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ clipPath: "inset(10% 10% 10% 10% round 28px)" }}
          data-pp-no-rv
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.3, ease: EASE }}
          className="relative isolate lg:col-span-5 lg:order-1 flex min-h-[400px] sm:min-h-[460px] lg:min-h-[600px] items-end overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[var(--color-ink-deep)]"
        >
          <Image
            src={photo}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            unoptimized={isPreOptimizedMedia(photo)}
            className="-z-10 object-cover"
          />
          {c.closing && (
            <>
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgba(14,35,43,0.92)] via-[rgba(14,35,43,0.35)] to-transparent" />
              <MaskedHeading
                as="h3"
                text={c.closing}
                onDark
                className="pp-h3 !text-white !text-[clamp(1.5rem,2.2vw,2.1rem)] !leading-[1.25] p-6 sm:p-9"
              />
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
