"use client";

import Image from "next/image";
import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";

export default function LeisureHighlights({ content }: { content?: any }) {
  const heading =
    content?.heading && content.heading !== "Leisure Highlights"
      ? content.heading
      : "More than a stay. A whole lot of stories.";
  const bannerDescription =
    content?.description &&
    content.description !== "Unwind and relax." &&
    content.description !==
      "Curated experiences designed to slow time. Discover our collection of quiet moments, architectural elegance, and unparalleled serenity." &&
    content.description !==
      "Our concierges are local curators, ready to craft bespoke itineraries that bypass the typical tourist trails and immerse you in authentic culture." &&
    content.description !== ""
      ? content.description
      : "Because the best trips are about everything you do in between.";

  const title1 =
    content?.title1 &&
    content.title1 !== "Always there, never in the way" &&
    content.title1 !== "Sunsets down, served by the sea"
      ? content.title1
      : "Go beyond the guidebooks";

  const desc1 =
    content?.desc1 &&
    content.desc1 !==
      "Experience culinary artistry as the sun dips below the horizon. Our curated evening dining brings the finest local ingredients to your table, accompanied by the gentle sound of waves."
      ? content.desc1
      : "Secret spots, hidden beaches, beautiful tables and local favourites. Discover the Goa you won't find on every itinerary.";

  const image1 =
    content?.image1 && !content.image1.includes("photo-")
      ? content.image1
      : "/media/leisure/go-beyond-guidebooks.jpg";

  const title2 =
    content?.title2 &&
    content.title2 !== "Wheels for every mood" &&
    content.title2 !== "A look into every sunset"
      ? content.title2
      : "A little extra, just for you";

  const desc2 =
    content?.desc2 &&
    content.desc2 !==
      "Each property is architecturally aligned to capture the golden hour. Unwind in spacious, minimalist comfort while nature puts on its daily masterpiece just outside your window."
      ? content.desc2
      : "Private chefs, relaxing massages, intimate celebrations and thoughtful little surprises. Whatever the occasion, we make it special.";

  const image2 =
    content?.image2 && !content.image2.includes("photo-")
      ? content.image2
      : "/media/leisure/a-little-extra.jpg";

  const bannerImage =
    (content?.bannerImage && !content.bannerImage.includes("photo-")) ||
    (content?.image3 && !content.image3.includes("photo-"))
      ? content.bannerImage || content.image3
      : "/media/leisure/more-than-a-stay.jpg";

  const sectionRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bannerScale = useTransform(scrollYProgress, [0, 0.45], [1.18, 1]);

  const stories = [
    { title: title1, desc: desc1, image: image1 },
    { title: title2, desc: desc2, image: image2 },
  ];

  return (
    <section ref={sectionRef} className="relative w-full bg-[var(--color-sand)]">
      {/* Layer 1: banner — sticky on large screens so the story cards slide over it */}
      <div className="sticky top-0 z-0 h-[100svh] lg:h-[100dvh] min-h-[480px] sm:min-h-[520px] w-full overflow-hidden flex items-center justify-center text-center px-6 bg-[var(--color-ink-deep)]">
        <motion.div style={{ scale: bannerScale }} className="absolute inset-0">
          <Image
            src={bannerImage}
            alt=""
            fill
            sizes="100vw"
            unoptimized={isPreOptimizedMedia(bannerImage)}
            className="object-cover object-center"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 70% at 50% 50%, rgba(14,35,43,0.55) 0%, rgba(14,35,43,0.25) 70%), linear-gradient(180deg, rgba(14,35,43,0.25), rgba(14,35,43,0.45))",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <MaskedHeading
            text={heading.replace(/(\S+\.)$/, "*$1*")}
            onDark
            className="pp-display !text-white !text-[clamp(2.1rem,5.6vw,5rem)]"
          />
          <Reveal y={16} delay={0.4}>
            <p className="mt-4 sm:mt-6 text-white/85 text-[15px] sm:text-lg font-sans font-light leading-relaxed max-w-lg">
              {bannerDescription}
            </p>
          </Reveal>
          <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3 text-white/60 text-[11px] font-sans tracking-[0.24em] uppercase">
            <span>Scroll to explore</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-4 bg-white"
                animate={{ y: [-16, 40] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Layers 2 & 3: story cards, sticky-stacked on every screen: each slides up over the last and holds. */}
      {stories.map((s, i) => {
        const reversed = i % 2 === 1;
        // On phones the last card ends with its content, so no empty band follows it.
        const last = i === stories.length - 1;
        return (
          <div
            key={i}
            className={`sticky top-0 z-10 lg:h-[100dvh] flex items-stretch ${last ? "max-lg:h-auto" : "h-[100svh] min-h-[480px]"}`}
            style={{ zIndex: 10 + i }}
          >
            <div className="w-full h-full bg-[var(--color-sand)] rounded-t-[28px] sm:rounded-t-[32px] lg:rounded-t-[40px] shadow-[0_-30px_60px_-30px_rgba(14,35,43,0.45)] flex items-start lg:items-center pt-[92px] pb-12 sm:pt-[110px] lg:py-0">
              <div
                className={`pp-container grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 xl:gap-24 items-center`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  data-pp-no-rv whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative aspect-[4/3.4] [@media(max-height:700px)]:aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5] max-h-[52svh] lg:max-h-[78dvh] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] group ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    unoptimized={isPreOptimizedMedia(s.image)}
                    className="object-cover object-center transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </motion.div>

                <div className={`flex flex-col ${reversed ? "lg:order-1 lg:items-end lg:text-right" : ""}`}>
                  <MaskedHeading
                    as="h3"
                    text={s.title}
                    className="pp-h2 max-w-xl"
                  />
                  <Reveal y={16} delay={0.25}>
                    <p className="pp-lead mt-3 sm:mt-5 max-w-md">{s.desc}</p>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
