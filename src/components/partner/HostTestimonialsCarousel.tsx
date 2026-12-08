"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";

type Testimonial = { id: string; name: string; role: string; quote: string };

const SEED: Testimonial[] = [
  { id: "julianne-thorne", quote: "Partnering with Pink Papaya transformed our boutique estate from a hidden gem into a globally recognized architectural destination. Their eye for detail and commitment to intentionality in hospitality is truly unmatched in the industry.", name: "Julianne Thorne", role: "Owner, Casa Della Luce — Tuscany" },
  { id: "rahul-mehra", quote: "Pink Papaya didn't just manage our villa — they elevated it. Every guest leaves raving about the experience, and our bookings have tripled since joining. The team treats your property like their own.", name: "Rahul Mehra", role: "Owner, The Amber House — Goa" },
  { id: "sofia-dasilva", quote: "What impressed me most was the transparency. Real-time dashboards, proactive communication, zero surprises. Our property has never performed better financially or in terms of guest satisfaction.", name: "Sofia da Silva", role: "Host, Villa Brisa — Algarve" },
  { id: "kenji-watanabe", quote: "The curation Pink Papaya brings is extraordinary. They understood the soul of our traditional ryokan-inspired home and ensured every guest experience honored that. Revenue is secondary to integrity here.", name: "Kenji Watanabe", role: "Owner, The Garden Retreat — Goa" },
  { id: "ananya-krishnan", quote: "From onboarding to daily operations, the Pink Papaya team is flawless. My heritage property was in safe hands from day one. It is rare to find a hospitality partner that genuinely cares about your home.", name: "Ananya Krishnan", role: "Owner, Nila House — Kerala" },
];

export default function HostTestimonialsCarousel() {
  const [items, setItems] = useState<Testimonial[]>(SEED);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  // Bumped on every change so the progress line restarts from zero, also after an arrow tap.
  const [cycle, setCycle] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    fetch("/api/host-testimonials")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { if (Array.isArray(data) && data.length > 0) setItems(data); })
      .catch(() => {});
  }, []);

  const goTo = useCallback((i: number, dir: number) => {
    setDirection(dir);
    setIndex(i);
    setCycle((c) => c + 1);
  }, []);
  const prev = useCallback(() => {
    goTo((index - 1 + items.length) % items.length, -1);
  }, [index, items.length, goTo]);

  const next = useCallback(() => {
    goTo((index + 1) % items.length, 1);
  }, [index, items.length, goTo]);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next, items.length]);

  const current = items[index];

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  };

  return (
    <section
      className="pp-section bg-white"
      // Only a real mouse hover pauses; taps on a phone must not stop the slider or hide the line.
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
    >
      <div className="pp-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">

          {/* Left: sticky heading */}
          <div className="lg:pt-2">
            <MaskedHeading text="What Our Hosts *Say*" className="pp-h2 text-[var(--color-ink)] max-w-[12ch]" />

            {/* Dot nav */}
            {items.length > 1 && (
              <div className="flex items-center gap-2.5 mt-10">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > index ? 1 : -1)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === index ? 24 : 8,
                      height: 8,
                      background: i === index ? "var(--color-papaya)" : "var(--color-line)",
                    }}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Progress bar: always shown; restarts on every change and holds while paused */}
            {items.length > 1 && (
              <div className="mt-4 h-[2px] bg-[var(--color-line)] rounded-full overflow-hidden w-24">
                <motion.div
                  key={`prog-${cycle}-${paused}`}
                  className="h-full bg-[var(--color-papaya)] rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: paused ? "0%" : "100%" }}
                  transition={{ duration: paused ? 0 : 6, ease: "linear" }}
                />
              </div>
            )}
          </div>

          {/* Right: testimonial */}
          <div
            className="relative min-h-[320px] flex flex-col justify-center touch-pan-y"
            onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
            onTouchEnd={(e) => {
              const t = touch.current;
              touch.current = null;
              if (!t) return;
              const dx = e.changedTouches[0].clientX - t.x;
              const dy = e.changedTouches[0].clientY - t.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
            }}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Decorative quote mark */}
                <div
                  className="font-display text-[110px] leading-none text-[var(--color-papaya)] select-none mb-2"
                  style={{ fontFamily: "var(--font-display)", lineHeight: 0.8 }}
                  aria-hidden
                >
                  &ldquo;
                </div>

                {/* Quote text */}
                <blockquote className="font-display text-[1.5rem] sm:text-[1.9rem] lg:text-[2.15rem] font-normal text-[var(--color-ink)] leading-[1.4] mt-4 mb-10">
                  {current.quote}
                </blockquote>

                {/* Author + arrows */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-[20px] text-[var(--color-ink)]">
                      {current.name}
                    </p>
                    {current.role && (
                      <p className="font-sans text-[13px] text-[var(--color-muted)] mt-1">
                        {current.role}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={prev}
                      aria-label="Previous testimonial"
                      className="flex items-center justify-center w-12 h-12 rounded-full border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:border-[var(--color-ink)] hover:text-white transition-colors duration-300 cursor-pointer"
                    >
                      <ChevronLeft size={18} strokeWidth={1.6} />
                    </button>
                    <button
                      onClick={next}
                      aria-label="Next testimonial"
                      className="flex items-center justify-center w-12 h-12 rounded-full border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:border-[var(--color-ink)] hover:text-white transition-colors duration-300 cursor-pointer"
                    >
                      <ChevronRight size={18} strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
