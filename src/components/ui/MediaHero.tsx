"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskedHeading, accentLast } from "@/components/ui/SectionHeading";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Framed full-bleed hero shared by inner pages: rounded media frame that unclips on load,
 * slow Ken Burns + parallax on the photo/video, masked-word headline, fading lead.
 */
export default function MediaHero({
  title,
  description,
  imageUrl,
  videoUrl,
  videoFallbackUrl,
  posterUrl,
  size = "tall",
  align = "center",
  children,
  className,
}: {
  title: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  videoFallbackUrl?: string;
  posterUrl?: string;
  /** tall ≈ full viewport on desktop, medium ≈ 72vh. */
  size?: "tall" | "medium";
  align?: "center" | "left";
  children?: React.ReactNode;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  const left = align === "left";

  return (
    <section
      className={cn(
        // Phones: the frame fills the screen and the nav floats over it, like the home hero.
        "relative bg-white p-2 sm:pt-[88px] md:pt-[92px] sm:px-5 lg:px-7 sm:pb-5 lg:pb-7",
        size === "tall" && "lg:h-[100dvh] lg:flex lg:flex-col",
        className
      )}
    >
      <motion.div
        ref={frameRef}
        initial={{ clipPath: "inset(4% 3% 4% 3% round 40px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
        transition={{ duration: 1.4, ease: EASE }}
        className={cn(
          "relative w-full overflow-hidden rounded-[22px] sm:rounded-[32px] bg-[var(--color-ink-deep)] flex flex-col justify-center px-6 sm:px-12 lg:px-16 pt-[96px] pb-14 sm:py-20",
          "max-sm:h-[calc(100svh-16px)]",
          size === "tall" ? "min-h-[500px] sm:min-h-[600px] lg:min-h-[480px] lg:flex-1" : "min-h-[440px] sm:min-h-[520px] lg:min-h-[72vh]",
          left ? "items-start text-left" : "items-center text-center"
        )}
      >
        <motion.div style={{ y: mediaY }} className="absolute inset-[-2%_0_-12%_0] z-0">
          <div className="absolute inset-0 pp-kenburns">
            {videoUrl ? (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                poster={posterUrl}
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
              >
                <source src={videoUrl} type="video/mp4" />
                {videoFallbackUrl && <source src={videoFallbackUrl} type="video/mp4" />}
              </video>
            ) : imageUrl ? (
              <Image
                src={imageUrl}
                alt=""
                fill
                priority
                sizes="100vw"
                quality={90}
                unoptimized={isPreOptimizedMedia(imageUrl)}
                className="pointer-events-none object-cover object-center"
              />
            ) : null}
          </div>
        </motion.div>

        <div
          aria-hidden
          className="absolute inset-0 z-10"
          style={{
            background: left
              ? "linear-gradient(90deg, rgba(14,35,43,0.72) 0%, rgba(14,35,43,0.35) 55%, rgba(14,35,43,0.15) 100%), linear-gradient(180deg, rgba(14,35,43,0.3) 0%, rgba(14,35,43,0) 30%, rgba(14,35,43,0.4) 100%)"
              : "radial-gradient(120% 80% at 50% 45%, rgba(14,35,43,0.15) 0%, rgba(14,35,43,0.5) 100%), linear-gradient(180deg, rgba(14,35,43,0.35) 0%, rgba(14,35,43,0.05) 35%, rgba(14,35,43,0.55) 100%)",
          }}
        />

        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className={cn("relative z-20 max-w-4xl flex flex-col", left ? "items-start" : "items-center")}
        >
          <MaskedHeading
            as="h1"
            text={accentLast(title)}
            animateOnMount
            delay={0.6}
            onDark
            className="pp-display !text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.25)]"
          />
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
              className="font-sans text-white/90 text-base sm:text-lg md:text-xl font-light mt-5 sm:mt-6 max-w-xl leading-relaxed"
            >
              {description}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
              className="mt-8"
            >
              {children}
            </motion.div>
          )}
        </motion.div>

      </motion.div>
    </section>
  );
}
