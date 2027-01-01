"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import HeroSearchBar from "@/components/home/HeroSearchBar";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";

type Props = {
  content?: {
    title?: string;
    description?: string;
    ctaLabel?: string;
    backgroundUrl?: string;
  };
  /** Extra images; when given, the hero cross-fades through them on an interval. */
  slides?: string[];
  showSearchBar?: boolean;
  className?: string;
};

const DEFAULT_HERO_BG = "/media/hero/hero-beach.jpg";
const EASE = [0.22, 1, 0.36, 1] as const;

/** Accent the last word in italic papaya unless the CMS title already marks one with *…*. */
function withAccent(title: string) {
  if (title.includes("*")) return title;
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return title;
  const last = words.pop();
  return `${words.join(" ")} *${last}*`;
}

const SLIDE_MS = 6500;

export default function HomeHero({ content, slides, showSearchBar = true, className }: Props) {
  const isValidBg =
    content?.backgroundUrl &&
    content.backgroundUrl.trim() !== "" &&
    !content.backgroundUrl.includes("8640d142-0953-47f0-848b-a37f413adce1");
  const [imgSrc, setImgSrc] = useState(isValidBg ? content!.backgroundUrl! : DEFAULT_HERO_BG);

  useEffect(() => {
    setImgSrc(isValidBg ? content!.backgroundUrl! : DEFAULT_HERO_BG);
  }, [content?.backgroundUrl, isValidBg]);

  const allSlides = [imgSrc, ...(slides ?? []).filter((s) => s && s !== imgSrc)].slice(0, 6);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<string, true>>({});
  const usable = allSlides.filter((s) => !failed[s]);
  const count = usable.length;

  useEffect(() => {
    if (count < 2) return;
    const t = setInterval(() => setActive((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(t);
  }, [count, active]);

  const current = usable[active % Math.max(count, 1)] ?? DEFAULT_HERO_BG;

  const title = content?.title || "Stay where every moment feels like a mood";
  const description =
    content?.description || "Curated vacation homes made for unforgettable getaways.";

  // Gentle parallax: the photo drifts slower than the page and the copy fades out.
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      className={`relative bg-white pt-[88px] sm:pt-[100px] lg:pt-[112px] px-3 sm:px-5 lg:px-7 flex flex-col h-[100svh] min-h-[560px] max-h-[1100px] sm:h-auto sm:max-h-none lg:h-[100dvh] lg:max-h-[1200px] ${className || ""}`}
    >
      {/* Photo frame sits below the nav; the search bar overlaps its bottom edge. */}
      <div
        ref={frameRef}
        className="relative w-full flex-1 min-h-[300px] sm:flex-none sm:min-h-[600px] lg:flex-1 lg:min-h-[460px] rounded-[24px] sm:rounded-[32px] bg-[var(--color-ink-deep)]"
      >
        {/* Photo layer (clipped separately so the search menus can overflow the frame) */}
        <motion.div
          initial={{ clipPath: "inset(3% 3% 3% 3% round 36px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <motion.div style={{ y: imgY }} className="absolute inset-[-2%_0_-12%_0] z-0">
            <AnimatePresence initial={false}>
              <motion.div
                key={current}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1.02 }}
                  transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current}
                    alt="Pink Papaya Stays — a handpicked home in Goa"
                    fill
                    priority={active === 0}
                    sizes="100vw"
                    quality={90}
                    unoptimized={isPreOptimizedMedia(current)}
                    onError={() =>
                      current === imgSrc && imgSrc !== DEFAULT_HERO_BG
                        ? setImgSrc(DEFAULT_HERO_BG)
                        : setFailed((f) => ({ ...f, [current]: true }))
                    }
                    className="pointer-events-none object-cover object-center"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Layered gradients: soft top for the nav, a centre wash behind the copy, deeper bottom */}
          <div
            aria-hidden
            className="absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(80% 55% at 50% 50%, rgba(14,35,43,0.45) 0%, rgba(14,35,43,0.2) 70%, rgba(14,35,43,0.3) 100%), linear-gradient(180deg, rgba(14,35,43,0.4) 0%, rgba(14,35,43,0.1) 30%, rgba(14,35,43,0.15) 65%, rgba(14,35,43,0.6) 100%)",
            }}
          />
        </motion.div>

        {/* Copy + search, centred a little above the middle; top padding clears the floating nav */}
        <div
          className={`relative z-20 h-full flex flex-col items-center justify-center text-center px-5 sm:px-12 pt-6 sm:pt-16 ${
            showSearchBar ? "pb-[96px] sm:pb-32" : "pb-10 sm:pb-16"
          }`}
        >
          <motion.div style={{ y: copyY, opacity: copyOpacity }} className="max-w-4xl flex flex-col items-center px-2">
            <MaskedHeading
              as="h1"
              text={withAccent(title)}
              animateOnMount
              delay={0.65}
              onDark
              className="pp-display !text-[clamp(2rem,8.6vw,2.6rem)] [@media(max-height:620px)]:!text-[1.8rem] sm:!text-[clamp(2.4rem,4.8vw,4.5rem)] !leading-[1.06] !text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.25)]"
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
              className="font-sans text-white/90 text-[15px] sm:text-lg md:text-xl font-light mt-3 sm:mt-6 max-w-[30ch] sm:max-w-xl leading-snug sm:leading-relaxed"
            >
              {description}
            </motion.p>
          </motion.div>

        </div>

        {/* Slide dots */}
        {count > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className={`absolute z-20 left-1/2 -translate-x-1/2 flex items-center gap-1 ${showSearchBar ? "bottom-[66px] sm:bottom-[104px] lg:bottom-[64px]" : "bottom-4"}`}
          >
            {usable.map((src, i) => {
              const on = i === active % count;
              return (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show image ${i + 1} of ${count}`}
                  aria-current={on}
                  onClick={() => setActive(i)}
                  className="flex h-6 w-5 items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block rounded-full bg-white transition-all duration-500 ${on ? "h-2 w-2 opacity-100" : "h-1.5 w-1.5 opacity-50 hover:opacity-80"}`}
                  />
                </button>
              );
            })}
          </motion.div>
        )}
      </div>

      {showSearchBar ? (
        <div className="relative z-30 -mt-[60px] sm:-mt-20 lg:-mt-11 mb-3 sm:mb-6 shrink-0">
          <HeroSearchBar />
        </div>
      ) : (
        <div className="mb-6 sm:mb-10" />
      )}
    </section>
  );
}
