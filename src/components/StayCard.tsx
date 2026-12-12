"use client";

import * as React from "react";
import { cn } from "@/utils/utils";
import { formatPriceString } from "@/utils/formatCurrency";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";
import Link from "next/link";
import Image from "next/image";
import { Heart, PawPrint, MapPin, ArrowUpRight } from "lucide-react";
import { SpecIcon } from "@/lib/stayIcons";
import { isPreOptimizedMedia, sizedMediaUrl } from "@/lib/media-url";
import { DEFAULT_PLACEHOLDER } from "@/utils/image";

type StayCardProps = {
  title: string;
  imageUrl: string;
  images?: string[];
  area?: string;
  bed?: string;
  guests?: string;
  pricePerNight?: string;
  location?: string;
  className?: string;
  href?: string;
  badge?: string;
  amenities?: string[];
  /** "classic" is the original home-page card, kept exactly as it was. */
  variant?: "default" | "classic";
  /** Swipe between photos. Turn off when the card sits in a horizontally swiped row. */
  photoSwipe?: boolean;
  /** Disable Next.js background RSC prefetching when rendering many cards. */
  prefetch?: boolean;
};

export default function StayCard({
  title,
  imageUrl,
  images,
  area,
  bed,
  guests,
  className,
  href,
  pricePerNight,
  location,
  badge,
  variant = "default",
  photoSwipe = true,
  prefetch,
}: StayCardProps) {
  const allCandidateImages = [imageUrl, ...(images ?? [])].filter(
    (s) => typeof s === "string" && s.trim() !== ""
  );
  const validImages = allCandidateImages.filter(
    (item, index) => allCandidateImages.indexOf(item) === index
  );
  const displayImages = validImages.length > 0 ? validImages : [DEFAULT_PLACEHOLDER];
  const showCarousel = photoSwipe && displayImages.length > 1;

  const CardWrapper = href ? Link : "div";
  const cardWrapperProps = href ? { href, ...(prefetch === false ? { prefetch: false } : {}) } : {};

  const defaultBadge =
    badge ||
    (title.toLowerCase().includes("villas") || title.toLowerCase().includes("tisya")
      ? "Guest Favorite"
      : title.toLowerCase().includes("lirio")
      ? "Pet Friendly"
      : null);

  const hasNumericPrice = Boolean(pricePerNight && /\d/.test(pricePerNight));
  const rawPrice = hasNumericPrice ? formatPriceString(pricePerNight) : null;

  const specs = [
    guests || "4 Guests",
    bed || "2 Rooms",
    area || "2 Bathrooms",
  ].filter((s) => /\d/.test(s)); // some records hold a place name in "area"; the location line already shows it

  if (variant === "classic") {
    const classicImg = "object-cover transition-transform duration-700 scale-[1.01] group-hover:scale-[1.03]";
    return (
      <div
        className={cn(
          "group relative w-full rounded-[18px] sm:rounded-[20px] border border-neutral-200/90 bg-white overflow-hidden shadow-[0_3px_16px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300 flex flex-col justify-between max-w-md mx-auto md:max-w-none",
          className
        )}
      >
        <CardWrapper {...(cardWrapperProps as any)} className="block w-full h-full flex flex-col justify-between">
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 rounded-t-[18px] sm:rounded-t-[20px]">
              {showCarousel ? (
                <Carousel className="w-full h-full" opts={{ loop: true, watchDrag: photoSwipe }}>
                  <CarouselContent className="h-full !ml-0">
                    {displayImages.slice(0, 5).map((src, idx) => (
                      <CarouselItem key={idx} className="!pl-0 relative aspect-[16/10] w-full h-full overflow-hidden">
                        <Image
                          src={sizedMediaUrl(src, 960)}
                          alt={title?.trim() || "Pink Papaya Stay"}
                          fill
                          loading="lazy"
                          unoptimized={isPreOptimizedMedia(src)}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className={classicImg}
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-3 h-8 w-8 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-90 transition-opacity duration-300 border-none bg-white/90 text-[var(--color-ink)] hover:bg-white shadow-sm" />
                  <CarouselNext className="right-3 h-8 w-8 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-90 transition-opacity duration-300 border-none bg-white/90 text-[var(--color-ink)] hover:bg-white shadow-sm" />
                  <CarouselDots className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20" />
                </Carousel>
              ) : (
                <Image
                  src={sizedMediaUrl(displayImages[0], 960)}
                  alt={title?.trim() || "Pink Papaya Stay"}
                  fill
                  loading="lazy"
                  unoptimized={isPreOptimizedMedia(displayImages[0])}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={classicImg}
                />
              )}
            </div>

            <div className="pt-3 sm:pt-3.5 px-4 sm:px-[18px] xl:px-5 pb-1.5 space-y-1.5">
              <div>
                <h3 className="font-display italic font-medium text-lg sm:text-xl lg:text-[19px] xl:text-xl text-[var(--color-ink)] leading-snug line-clamp-1 group-hover:text-[#C07A5A] transition-colors">
                  {title}
                </h3>
                <p className="text-[var(--color-ink)]/70 text-xs sm:text-sm font-sans font-normal mt-0.5 truncate">
                  {location || "Assagao, Goa"}
                </p>
              </div>
              <p className="text-[var(--color-ink)] font-medium text-base sm:text-lg font-sans">
                {hasNumericPrice ? <>{rawPrice} <span className="text-sm font-normal text-[var(--color-ink)]/60">/ night</span></> : "Price on request"}
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-[18px] xl:px-5 pb-3 sm:pb-3.5 pt-1">
            <div
              className="rounded-xl border border-neutral-200/90 bg-white py-1.5 px-1 grid divide-x divide-neutral-200/80 text-center font-sans"
              style={{ gridTemplateColumns: `repeat(${specs.length}, minmax(0, 1fr))` }}
            >
              {specs.map((label) => (
                <div key={label} className="flex items-center justify-center gap-1 sm:gap-1.5 px-0.5 sm:px-1 min-w-0">
                  <SpecIcon label={label} className="w-3.5 h-3.5 shrink-0 text-[#C07A5A]" />
                  <span className="text-[11px] sm:text-xs font-medium text-[#C07A5A] truncate">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </CardWrapper>
      </div>
    );
  }

  const imgClass =
    "object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]";

  return (
    <div
      className={cn(
        "group relative w-full max-w-md mx-auto md:max-w-none rounded-[16px] sm:rounded-[22px] bg-white border border-[var(--color-line)] overflow-hidden flex flex-col",
        "shadow-[0_1px_2px_rgba(22,50,60,0.04)] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_60px_-28px_rgba(22,50,60,0.45)]",
        className
      )}
    >
      <CardWrapper {...(cardWrapperProps as any)} className="flex flex-col h-full w-full">
        {/* Image */}
        <div className="relative aspect-[5/4] sm:aspect-[4/3] w-full overflow-hidden bg-[var(--color-sand)]">
          {defaultBadge && (
            <div className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 z-20 bg-white/90 backdrop-blur text-[var(--color-papaya-deep)] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9.5px] sm:text-[11px] font-semibold tracking-wide flex items-center gap-1.5 shadow-sm">
              {defaultBadge.includes("Favorite") ? (
                <Heart className="w-3 h-3 fill-current" />
              ) : (
                <PawPrint className="w-3 h-3" />
              )}
              <span>{defaultBadge}</span>
            </div>
          )}

          {showCarousel ? (
            <Carousel className="w-full h-full" opts={{ loop: true, watchDrag: photoSwipe }}>
              <CarouselContent className="h-full !ml-0">
                {displayImages.slice(0, 5).map((src, idx) => (
                  <CarouselItem key={idx} className="!pl-0 relative aspect-[5/4] sm:aspect-[4/3] w-full h-full overflow-hidden">
                    <Image
                      src={sizedMediaUrl(src, 720)}
                      alt={title?.trim() || "Pink Papaya Stay"}
                      fill
                      loading="lazy"
                      unoptimized={isPreOptimizedMedia(src)}
                      sizes="(max-width: 640px) 50vw, (max-width: 1200px) 50vw, 33vw"
                      className={imgClass}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex left-3 h-8 w-8 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 border-none bg-white/90 text-[var(--color-ink)] hover:bg-white shadow-sm" />
              <CarouselNext className="hidden sm:flex right-3 h-8 w-8 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 border-none bg-white/90 text-[var(--color-ink)] hover:bg-white shadow-sm" />
              <CarouselDots className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 scale-[0.85] sm:scale-100" />
            </Carousel>
          ) : (
            <Image
              src={sizedMediaUrl(displayImages[0], 720)}
              alt={title?.trim() || "Pink Papaya Stay"}
              fill
              unoptimized={isPreOptimizedMedia(displayImages[0])}
              sizes="(max-width: 640px) 50vw, (max-width: 1200px) 50vw, 33vw"
              className={imgClass}
            />
          )}
          {/* soft bottom fade so the dots always read */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 bg-gradient-to-t from-black/25 to-transparent z-10" />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col px-3 pt-2.5 pb-3 sm:px-5 sm:pt-4 sm:pb-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-[16px] sm:text-[21px] leading-tight text-[var(--color-ink)] truncate">
                {title}
              </h3>
              <p className="mt-0.5 sm:mt-1 flex items-center gap-1 sm:gap-1.5 text-[11.5px] sm:text-[13px] text-[var(--color-muted)] font-sans truncate">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate">{location || "Assagao, Goa"}</span>
              </p>
            </div>
            <span
              aria-hidden
              className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink)] transition-all duration-500 group-hover:bg-[var(--color-papaya)] group-hover:border-[var(--color-papaya)] group-hover:text-white group-hover:rotate-45"
            >
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <ul className="mt-2 sm:mt-3 flex min-w-0 items-center gap-x-2.5 sm:gap-x-3 overflow-hidden font-sans text-[11.5px] sm:text-[13px] text-[var(--color-ink-soft)]">
            {specs.map((label, i) => (
              <li key={label} className={cn("flex items-center gap-1 sm:gap-1.5 whitespace-nowrap", i < 2 ? "shrink-0" : "min-w-0 hidden sm:flex")}>
                <SpecIcon label={label} className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[var(--color-papaya)]" />
                <span className="truncate">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-2 sm:pt-3">
            <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-[var(--color-line)] pt-2 sm:pt-3 font-sans">
              {hasNumericPrice ? (
                <p className="text-[var(--color-ink)] whitespace-nowrap truncate">
                  <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-[var(--color-muted)] mr-1.5">From</span>
                  <span className="text-[14px] sm:text-lg font-semibold">{rawPrice}</span>
                  <span className="text-[11.5px] sm:text-[13px] text-[var(--color-muted)]"> / night</span>
                </p>
              ) : (
                <p className="text-[13px] sm:text-[15px] font-medium text-[var(--color-ink)] whitespace-nowrap">Price on request</p>
              )}
            </div>
          </div>
        </div>
      </CardWrapper>
    </div>
  );
}
