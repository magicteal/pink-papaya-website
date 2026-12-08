"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function CuratedHomesSection({ content }: { content?: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="bg-white pp-section">
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <MaskedHeading text={content?.heading || "Curated *Homes*"} className="pp-h2 text-[var(--color-ink)]" />
          <Reveal y={16} delay={0.2}>
            <p className="pp-lead mt-6 max-w-[520px] whitespace-pre-line">
              {content?.body ??
                "At Pink Papaya Stays, we handpick homes defined by distinctive design, premium finishes, and exceptional comfort. Every property undergoes a comprehensive 200+ point inspection covering safety, hygiene, functionality, and presentation. Our standards ensure exceptional stays for guests while helping homeowners protect their property, maximise rental potential, and enjoy the confidence of professional management."}
            </p>
          </Reveal>
        </div>
        <motion.div
          ref={ref}
          initial={{ clipPath: "inset(10% 10% 10% 10% round 28px)", opacity: 0.4 }}
          data-pp-no-rv whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/3.2] lg:aspect-[7/6] overflow-hidden rounded-[28px] bg-[var(--color-sand)]"
        >
          <motion.div style={{ y }} className="absolute inset-[-10%_0]">
            <Image
              src={content?.image || "/media/about/about-curated-home.jpg"}
              alt="Curated interior"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
