"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/utils";
import { Button } from "@/components/ui/button";
import { MaskedHeading, accentLast } from "@/components/ui/SectionHeading";

type Align = "left" | "center" | "right";
type ButtonPlacement = "left" | "right" | "below";
type Tone = "dark" | "light";
type TitleSize = "sm" | "md" | "lg";

export interface HeaderContentProps {
  title: string;
  description?: string;
  descriptionPadding?: {
    left?: string;
    right?: string;
    top?: string;
    bottom?: string;
  };
  ctaLabel?: string;
  onCtaClick?: () => void;
  align?: Align;
  buttonPlacement?: ButtonPlacement;
  tone?: Tone;
  titleSize?: TitleSize;
  titleClass?: string;
  /** Eyebrow labels were retired from the design system; kept for API compatibility. */
  subTitle?: string;
  subTitleClass?: string;
  subTitlePosition?: "above" | "below";
  descriptionClass?: string;
  ctaSize?: "default" | "sm" | "lg" | "icon";
  ctaVariant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "outlineWhite"
    | "white"
    | "outlineBlack"
    | "accent";
  showCta?: boolean;
  /** h1 for page heroes (default), h2 for in-page sections. */
  as?: "h1" | "h2";
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroContent({
  title,
  description,
  descriptionPadding,
  ctaLabel = "Explore",
  onCtaClick,
  align = "center",
  buttonPlacement = "below",
  tone = "light",
  titleSize = "lg",
  titleClass,
  descriptionClass,
  ctaSize = "lg",
  ctaVariant = "default",
  showCta = true,
  as = "h1",
}: HeaderContentProps) {
  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right"
      : "items-center text-center";

  const titleSizeClass = {
    sm: "pp-h2",
    md: "pp-h2 md:!text-[clamp(2.6rem,5vw,4.4rem)]",
    lg: "pp-display",
  }[titleSize];

  const dark = tone === "dark";
  const descPad = descriptionPadding
    ? `${descriptionPadding.top ?? ""} ${descriptionPadding.right ?? ""} ${descriptionPadding.bottom ?? ""} ${descriptionPadding.left ?? ""}`.trim()
    : "";

  return (
    <div className={cn("flex flex-col", alignClass)}>
      <MaskedHeading
        as={as}
        text={accentLast(title)}
        onDark={dark}
        animateOnMount={as === "h1"}
        delay={as === "h1" ? 0.15 : 0}
        className={cn("max-w-full", titleSizeClass, dark ? "!text-white" : "text-[var(--color-ink)]", titleClass)}
      />
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          {...(as === "h1"
            ? { animate: { opacity: 1, y: 0 } }
            : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-10%" } })}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          className={cn(
            "pp-lead mt-5 sm:mt-6 max-w-2xl",
            dark && "!text-white/80",
            descPad,
            descriptionClass
          )}
        >
          {description}
        </motion.p>
      )}
      {showCta ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          className={cn(
            "mt-8 flex w-full gap-3 sm:gap-4",
            buttonPlacement === "left" && "justify-start",
            buttonPlacement === "right" && "justify-end",
            buttonPlacement === "below" &&
              (align === "left" ? "justify-start" : align === "right" ? "justify-end" : "justify-center")
          )}
        >
          <Button
            className="w-fit sm:w-auto font-sans uppercase tracking-[0.14em]"
            size={ctaSize}
            variant={ctaVariant}
            onClick={onCtaClick}
          >
            {ctaLabel}
          </Button>
        </motion.div>
      ) : null}
    </div>
  );
}
