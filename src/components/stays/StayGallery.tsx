"use client";

import Image from "next/image";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Images, X, MapPin, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SpecIcon } from "@/lib/stayIcons";
import { MaskedHeading } from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;
import Container from "@/components/Container";
import BrochureModal from "@/components/stays/BrochureModal";
import ShareMenu from "@/components/ui/ShareMenu";

interface StayGalleryProps {
  stayId?: string;
  title: string;
  description?: string;
  location?: string;
  area?: string;
  bed?: string;
  guests?: string;
  images?: string[];
  brochureUrl?: string;
}

export default function StayGallery({
  stayId = "",
  title,
  description,
  location,
  area,
  bed,
  guests,
  images = [],
  brochureUrl,
}: StayGalleryProps) {
  // Client mount check for React Portal
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Deduplicate and filter valid image URLs
  const galleryImages = Array.from(
    new Set(images.filter((img): img is string => typeof img === "string" && img.trim().length > 0))
  );

  // Fallback placeholder if no images exist
  if (galleryImages.length === 0) {
    galleryImages.push("/images/placeholder.png");
  }

  // Ensure we have 5 items for the desktop hero grid layout
  const gridImages = galleryImages.slice(0, 5);

  // Lightbox Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [brochureOpen, setBrochureOpen] = useState(false);

  // Mobile Hero Carousel State
  const [mobileIdx, setMobileIdx] = useState(0);
  const [mobileDir, setMobileDir] = useState(1);
  const [touchX, setTouchX] = useState<number | null>(null);
  const showMobile = (i: number) => {
    const n = galleryImages.length;
    const next = ((i % n) + n) % n;
    setMobileDir(i > mobileIdx ? 1 : -1);
    setMobileIdx(next);
  };
  // Up to six thumbnails; the sixth doubles as "+N more".
  const thumbs = galleryImages.slice(0, 6);

  const openLightbox = (index: number) => {
    setActiveIdx(index);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevImage = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  // Keyboard navigation & escape key listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, nextImage, prevImage]);

  const tile = {
    hidden: { opacity: 0, clipPath: "inset(12% 12% 12% 12% round 24px)" },
    show: { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 0px)", transition: { duration: 1.1, ease: EASE } },
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  const renderLightboxModal = () => (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[99999] bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col justify-between backdrop-blur-xl select-none pointer-events-auto"
        >
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-[var(--color-line)] bg-white/90 z-[100000] relative shadow-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-sm sm:text-base tracking-wide bg-[var(--color-sand)] text-[var(--color-ink)] border border-[var(--color-line)] px-3.5 py-1 rounded-full">
                {activeIdx + 1} / {galleryImages.length}
              </span>
              <span className="hidden sm:inline-block font-display text-lg text-[var(--color-ink)] font-normal truncate max-w-xs md:max-w-md">
                {title}
              </span>
            </div>

            {/* Prominent Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="relative z-[100001] w-11 h-11 rounded-full bg-[var(--color-sand)] hover:bg-[var(--color-line)] text-[var(--color-ink)] flex items-center justify-center transition-all border border-[var(--color-line)] shadow-sm cursor-pointer active:scale-90"
              aria-label="Close gallery"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Center Image View */}
          <div
            onClick={closeLightbox}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX === null) return;
              const dx = e.changedTouches[0].clientX - touchX;
              setTouchX(null);
              if (Math.abs(dx) > 40) (dx < 0 ? nextImage : prevImage)();
            }}
            className="relative flex-1 flex items-center justify-center px-4 py-3 overflow-hidden cursor-pointer touch-pan-y"
          >
            {/* Prev Arrow */}
            {galleryImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 sm:left-8 z-[100000] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 hover:bg-white text-[var(--color-ink)] border border-[var(--color-line)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_-20px_rgba(22,50,60,0.4)]"
                aria-label="Previous photo"
                type="button"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
              </button>
            )}

            {/* Main Image Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full h-full max-w-6xl max-h-[78vh] flex items-center justify-center cursor-default"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIdx}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <Image
                    src={galleryImages[activeIdx]}
                    alt={`${title} - Photo ${activeIdx + 1}`}
                    fill
                    className="object-contain max-h-[78vh] rounded-2xl"
                    sizes="100vw"
                    priority
                    unoptimized={isPreOptimizedMedia(galleryImages[activeIdx])}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Arrow */}
            {galleryImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 sm:right-8 z-[100000] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 hover:bg-white text-[var(--color-ink)] border border-[var(--color-line)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_-20px_rgba(22,50,60,0.4)]"
                aria-label="Next photo"
                type="button"
              >
                <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Bottom Bar: Thumbnail Navigation Strip */}
          <div className="px-4 py-3 bg-white/95 border-t border-[var(--color-line)] overflow-x-auto no-scrollbar z-[100000] relative">
            <div className="flex items-center justify-center gap-2 min-w-max mx-auto px-4">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDirection(i > activeIdx ? 1 : -1);
                    setActiveIdx(i);
                  }}
                  className={`relative w-14 h-10 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    i === activeIdx
                      ? "border-[var(--color-papaya)] scale-105 opacity-100 shadow-md ring-2 ring-[var(--color-papaya)]/30"
                      : "border-[var(--color-line)] opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                    unoptimized={isPreOptimizedMedia(img)}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // "6+2 Guests" -> { value: "6+2", label: "Guests" }
  const splitSpec = (raw?: string) => {
    if (!raw) return null;
    const m = raw.trim().match(/^([\d+.]+)\s*(.*)$/);
    return m ? { value: m[1].trim(), label: m[2].trim() || raw } : { value: raw.trim(), label: "" };
  };
  const highlights = [guests, bed, area]
    .map((raw) => {
      const sp = splitSpec(raw);
      return sp && sp.label ? { ...sp, icon: <SpecIcon label={raw} className="w-4 h-4" /> } : null;
    })
    .filter(Boolean) as { value: string; label: string; icon: React.ReactNode }[];
  const facts = highlights;

  return (
    <section className="w-full bg-white pt-24 lg:pt-[108px] pb-2 font-sans">
      <Container>
        {/* ---------------------------------------------------- */}
        {/* DESKTOP HERO GRID (5 Images at Top - Tisya Style)    */}
        {/* ---------------------------------------------------- */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08 }}
          className="hidden md:grid md:grid-cols-4 gap-2.5 lg:gap-3 h-[380px] lg:h-[min(52vh,480px)] xl:h-[min(54vh,510px)] w-full"
        >
          {/* Main Large Image (Left Side: 50% Width, Full Height) */}
          <motion.div
            variants={tile}
            onClick={() => openLightbox(0)}
            className="md:col-span-2 relative h-full w-full rounded-[24px] overflow-hidden cursor-pointer group bg-[var(--color-sand)]"
          >
            <Image
              src={gridImages[0]}
              alt={`${title} - Photo 1`}
              fill
              priority
              className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized={isPreOptimizedMedia(gridImages[0])}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </motion.div>

          {/* 2x2 Grid of 4 Smaller Images (Right Side: 50% Width, Matching Left Height) */}
          <div className="md:col-span-2 grid grid-cols-2 grid-rows-2 gap-3 lg:gap-4 h-full min-h-0">
            {[1, 2, 3, 4].map((idx) => {
              const imgSrc = gridImages[idx] || gridImages[0];
              const isLastCard = idx === 4;

              return (
                <motion.div
                  key={idx}
                  variants={tile}
                  onClick={() => openLightbox(idx < gridImages.length ? idx : 0)}
                  className="relative h-full w-full min-h-0 rounded-[20px] overflow-hidden cursor-pointer group bg-[var(--color-sand)]"
                >
                  <Image
                    src={imgSrc}
                    alt={`${title} - Photo ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    unoptimized={isPreOptimizedMedia(imgSrc)}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                  {/* "Show all photos" Overlay Button on 5th Image */}
                  {isLastCard && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(0);
                      }}
                      className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white text-[var(--color-ink)] text-[13px] font-medium px-4 py-2.5 shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Images className="w-4 h-4" strokeWidth={1.75} />
                      <span>Show all photos</span>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ---------------------------------------------------- */}
        {/* MOBILE HERO CAROUSEL (< md Screens)                 */}
        {/* ---------------------------------------------------- */}
        <div className="md:hidden">
          <div
            className="relative w-full aspect-[4/3.2] sm:aspect-[16/11] rounded-[22px] overflow-hidden bg-[var(--color-sand)] touch-pan-y"
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX === null) return;
              const dx = e.changedTouches[0].clientX - touchX;
              setTouchX(null);
              if (Math.abs(dx) > 40) showMobile(mobileIdx + (dx < 0 ? 1 : -1));
            }}
          >
            <AnimatePresence initial={false} custom={mobileDir}>
              <motion.div
                key={mobileIdx}
                custom={mobileDir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={galleryImages[mobileIdx] || galleryImages[0]}
                  alt={`${title} - Photo ${mobileIdx + 1}`}
                  fill
                  priority={mobileIdx === 0}
                  onClick={() => openLightbox(mobileIdx)}
                  className="object-cover cursor-pointer"
                  sizes="100vw"
                  unoptimized={isPreOptimizedMedia(galleryImages[mobileIdx] || galleryImages[0])}
                />
              </motion.div>
            </AnimatePresence>

            {/* Photo count */}
            <div className="absolute top-3 left-3 z-10 bg-black/40 backdrop-blur-md text-white text-[11.5px] font-medium tracking-wide px-2.5 py-1 rounded-full">
              {mobileIdx + 1} / {galleryImages.length}
            </div>

            {/* Show all photos */}
            <button
              type="button"
              onClick={() => openLightbox(mobileIdx)}
              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 text-[var(--color-ink)] text-[12px] font-medium px-3 py-1.5 shadow-md backdrop-blur-md cursor-pointer"
            >
              <Images className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>All photos</span>
            </button>
          </div>

          {/* Thumbnails: tap to show; the last tile opens the full gallery */}
          {galleryImages.length > 1 && (
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {thumbs.map((src, i) => {
                const isMore = i === thumbs.length - 1 && galleryImages.length > thumbs.length;
                const on = !isMore && i === mobileIdx;
                return (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => (isMore ? openLightbox(i) : showMobile(i))}
                    aria-label={isMore ? `Show all ${galleryImages.length} photos` : `Show photo ${i + 1}`}
                    aria-current={on}
                    className={`relative aspect-square overflow-hidden rounded-[10px] bg-[var(--color-sand)] transition-all duration-300 ${
                      on ? "ring-2 ring-[var(--color-papaya)] ring-offset-1" : "opacity-80"
                    }`}
                  >
                    <Image src={src} alt="" fill sizes="16vw" className="object-cover" unoptimized={isPreOptimizedMedia(src)} />
                    {isMore && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[rgba(14,35,43,0.55)] font-sans text-[12px] font-semibold text-white">
                        +{galleryImages.length - thumbs.length + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>


        {/* Title + actions */}
        <div className="mt-5 sm:mt-7 grid grid-cols-1 lg:grid-cols-[1fr_auto] lg:items-center gap-5 lg:gap-10">
          <div className="min-w-0">
            <MaskedHeading
              as="h1"
              text={title}
              animateOnMount
              delay={0.25}
              className="text-[clamp(2rem,3.3vw,3rem)] leading-[1.05] tracking-[-0.01em] font-display text-[var(--color-ink)]"
            />
            {location && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
                className="mt-2 flex items-center gap-1.5 font-sans text-[14px] sm:text-[15px] text-[var(--color-ink-soft)]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-papaya)]" strokeWidth={1.75} />
                {location}
              </motion.p>
            )}

            {/* Key facts — phones: three separate items, each an icon badge with the figure beside it */}
            {facts.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                className="sm:hidden mt-4 grid gap-2 font-sans"
                style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, 1fr))` }}
              >
                {facts.map((h) => (
                  <li key={h.label} className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[var(--color-blush)] to-[#FBEDE6] text-[var(--color-papaya-deep)] ring-1 ring-[var(--color-papaya)]/15 shadow-[0_6px_14px_-8px_rgba(196,112,79,0.6)] [&_svg]:h-[18px] [&_svg]:w-[18px]">
                      {h.icon}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-display text-[20px] leading-none text-[var(--color-ink)] truncate">{h.value}</span>
                      <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)] truncate">{h.label}</span>
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Key facts — larger screens: inline row */}
            {facts.length > 0 && (
              <motion.ul
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: 0.08, delayChildren: 0.5 }}
                className="hidden sm:flex mt-5 flex-wrap items-center gap-x-6 gap-y-3 font-sans"
              >
                {facts.map((h) => (
                  <motion.li
                    key={h.label}
                    variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                    className="flex items-center gap-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-blush)] to-[#FBEDE6] text-[var(--color-papaya-deep)] ring-1 ring-[var(--color-papaya)]/15">
                      {h.icon}
                    </span>
                    <span className="text-[16px] leading-tight text-[var(--color-ink-soft)]">
                      <span className="font-medium text-[var(--color-ink)]">{h.value}</span> {h.label}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="flex items-center gap-2.5 [&_.pp-btn]:!min-h-[48px] [&_.pp-btn]:!px-5 [&_.pp-btn]:!text-[11.5px]"
          >
            <button
              onClick={() => setBrochureOpen(true)}
              className="pp-btn pp-btn--dark flex-1 justify-center sm:flex-none"
              title="Download property brochure"
              type="button"
            >
              <Download className="w-4 h-4" />
              <span>Download Brochure</span>
            </button>
            <ShareMenu title={title} iconOnly className="sm:hidden" />
            <ShareMenu title={title} className="hidden sm:block" />
          </motion.div>
        </div>

      </Container>

      {/* Property Brochure Lead Modal */}
      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        stayId={stayId}
        title={title}
        location={location}
        brochureUrl={brochureUrl}
      />

      {/* Render Lightbox Modal via Portal to document.body */}
      {mounted && createPortal(renderLightboxModal(), document.body)}
    </section>
  );
}
