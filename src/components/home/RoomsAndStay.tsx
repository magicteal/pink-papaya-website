"use client";

import * as React from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";
import { stays as staysData, stayCategories } from "@/data/stays";

// Category-specific background images and taglines
const CATEGORY_META: Record<
  string,
  { bg: string; tagline: string; link?: string }
> = {
  "luxury-villas": {
    bg: "/media/curated/sempre.jpg",
    tagline: "Sempre",
    link: "https://www.airbnb.co.in/rooms/1584060007789227621?photo_id=2454055921&source_impression_id=p3_1767265086_P3SvFS47jqQMMU8s",
  },
  "walk-to-beach": {
    bg: "/media/curated/casa-sukriti.jpg",
    tagline: "Casa Sukriti",
    link: "https://www.airbnb.co.in/rooms/783630926435060967?locale=en&_set_bev_on_new_domain=1763482134_EAMGYyMTVhZmY0MG&set_everest_cookie_on_new_domain=1763482134.EAZTAwNzU1MmUzNmVkNz.uLnlvwD24MTUWL06jpQW_yqFT9cx7lzLN_nPA-m5UT8&source_impression_id=p3_1767269332_P3pajUtRCigbyD-M",
  },
  "expansive-views": {
    bg: "/media/curated/the-fieldhouse.jpg",
    tagline: "The Fieldhouse",
    link: "https://www.airbnb.co.in/rooms/1553441010980352073?source_impression_id=p3_1766430801_P3qvUxE2VYL6sjv3",
  },
  "romantic-jacuzzi-escapes": {
    bg: "/media/curated/la-amore.jpg",
    tagline: "La Amore",
    link: "https://www.airbnb.co.in/rooms/1254938866510280695?viralityEntryPoint=1&unique_share_id=617B080B-A902-4CDE-BAC0-8EB6D0AEE324&slcid=343df8497fde4101909c8020309d12ff&s=76&feature=share&set_everest_cookie_on_new_domain=1763482134.EAZTAwNzU1MmUzNmVkNz.uLnlvwD24MTUWL06jpQW_yqFT9cx7lzLN_nPA-m5UT8&adults=1&channel=native&slug=eOL7J3zY&source_impression_id=p3_1767272983_P3x56lAyS7x-_e8v",
  },
};

// Override category names for the mockup design
const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  "luxury-villas": "Luxury Homes",
  "walk-to-beach": "Walk to the Beach",
  "expansive-views": "Expansive Views",
  "romantic-jacuzzi-escapes": "Romantic Jacuzzi Escapes",
};

// Override descriptions for richer copy
const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "luxury-villas":
    "Spacious, design-led homes made for slow mornings and sunset evenings",
  "walk-to-beach":
    "Just a stroll to the sand where comfort meets the ocean air",
  "expansive-views":
    "Wake up to sweeping views and endless horizons",
  "romantic-jacuzzi-escapes":
    "Cozy hideaways with private jacuzzis perfect for two",
};

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_ADVANCE_MS = 6000;

export default function RoomsAndStay({ content }: { content?: any }) {
  const categories = stayCategories.slice(0, 4).map((c, idx) => ({
    ...c,
    name: content?.[`title${idx + 1}`] || CATEGORY_DISPLAY_NAMES[c.id] || c.name,
    description:
      content?.[`desc${idx + 1}`] || CATEGORY_DESCRIPTIONS[c.id] || c.description,
  }));

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-20%" });

  function getBgImage(idx: number) {
    const catId = categories[idx].id;
    const customImage = content?.[`image${idx + 1}`];
    if (
      customImage &&
      !customImage.includes("photo-1613977257363") &&
      !customImage.includes("photo-1520250497591") &&
      !customImage.includes("photo-1578683010236") &&
      !customImage.includes("photo-1551882547") &&
      customImage !== "/images/luxury-villas.jpg" &&
      customImage !== "/images/mediterranean-villa.jpg" &&
      customImage !== "/media/curated/luxury-villas.jpg" &&
      customImage !== "/media/curated/mediterranean-villa.jpg"
    ) {
      return customImage;
    }
    const meta = CATEGORY_META[catId];
    if (meta) return meta.bg;
    const s = staysData.find((s) => s.category === catId);
    return s?.imageUrl || "";
  }

  // Auto-advance while visible; pause on hover/focus so nobody loses their place.
  React.useEffect(() => {
    if (paused || !inView) return;
    const t = setTimeout(
      () => setActiveIndex((i) => (i + 1) % categories.length),
      AUTO_ADVANCE_MS
    );
    return () => clearTimeout(t);
  }, [activeIndex, paused, inView, categories.length]);

  const activeBg = getBgImage(activeIndex);

  const heading =
    content?.heading &&
    content.heading !== "Experience the comfort." &&
    content.heading !== "Experience the\ncomfort."
      ? content.heading
      : "Curated *collections*";
  const description =
    content?.description && content.description.trim() !== ""
      ? content.description
      : "Thoughtfully chosen stays, for every kind of getaway";

  return (
    <section
      ref={sectionRef}
      className="bg-white pp-section"
      // Pause only for a real mouse hover or keyboard focus; a tap on a phone must not stop the timer.
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocusCapture={(e) => (e.target as HTMLElement).matches?.(":focus-visible") && setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 xl:gap-20 items-center">
        {/* Copy + list */}
        <div className="lg:col-span-5">
          <SectionHeading title={heading} description={description} className="mb-5 sm:mb-10" />

          <ul className="border-t border-[var(--color-line)]">
            {categories.map((c, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={c.id} className="relative border-b border-[var(--color-line)]">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={selected}
                    className="group w-full flex items-baseline gap-5 py-4 sm:py-6 text-left cursor-pointer"
                  >
                    <span className="flex-1 min-w-0">
                      <span
                        className={`block font-display text-[23px] sm:text-[30px] leading-tight transition-all duration-500 ${
                          selected
                            ? "text-[var(--color-ink)] italic translate-x-1"
                            : "text-[var(--color-ink)]/45 group-hover:text-[var(--color-ink)]/80"
                        }`}
                      >
                        {c.name}
                      </span>
                      <AnimatePresence initial={false}>
                        {selected && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="block overflow-hidden"
                          >
                            <span className="block pt-2.5 pl-1 font-sans text-[15px] leading-relaxed text-[var(--color-ink-soft)] max-w-md">
                              {c.description}
                            </span>
                            {/* Phones: the collection's photo opens with its tab */}
                            <span className="lg:hidden relative mt-4 mb-1 block aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-[var(--color-ink-deep)]">
                              <Image
                                src={getBgImage(idx)}
                                alt={c.name}
                                fill
                                sizes="90vw"
                                quality={85}
                                unoptimized
                                className="object-cover object-center"
                              />
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                  {/* progress line for the auto-advance */}
                  {selected && (
                    <motion.span
                      key={`${activeIndex}-${paused}`}
                      aria-hidden
                      className="absolute left-0 -bottom-px h-px bg-[var(--color-papaya)] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || !inView ? 0 : 1 }}
                      transition={{ duration: paused || !inView ? 0.3 : AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                      style={{ width: "100%" }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Image */}
        <div className="hidden lg:block lg:col-span-7">
          <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[1/1] xl:aspect-[6/5] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] bg-[var(--color-ink-deep)]">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeBg}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.9, ease: EASE }, scale: { duration: 1.6, ease: EASE } }}
                className="absolute inset-0"
              >
                <Image
                  src={activeBg}
                  alt={categories[activeIndex].name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={90}
                  unoptimized
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[rgba(14,35,43,0.18)] via-transparent to-transparent" />

          </div>
        </div>
      </div>
    </section>
  );
}
