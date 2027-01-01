"use client";

import React from "react";
import StayCard from "@/components/StayCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface StayItem {
  id: string;
  title: string;
  imageUrl: string;
  images?: string[];
  area: string;
  bed: string;
  guests: string;
  pricePerNight?: string;
  location?: string;
  amenities?: string[];
}

interface RecommendedStaysCarouselProps {
  stays: StayItem[];
}

export default function RecommendedStaysCarousel({ stays }: RecommendedStaysCarouselProps) {
  if (!stays || stays.length === 0) return null;

  return (
    <div className="w-full relative">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        {/* Cards Row (3 Cards Visible on Desktop: basis-1/3) */}
        <CarouselContent className="-ml-5 lg:-ml-6">
          {stays.map((s) => (
            <CarouselItem
              key={s.id}
              className="pl-5 lg:pl-6 basis-[88%] sm:basis-[70%] md:basis-1/2 lg:basis-1/3"
            >
              <div className="h-full">
                <StayCard
                  title={s.title}
                  imageUrl={s.imageUrl}
                  images={s.images}
                  area={s.area}
                  bed={s.bed}
                  guests={s.guests}
                  href={`/stays/${s.id}`}
                  pricePerNight={s.pricePerNight}
                  location={s.location}
                  amenities={s.amenities}
                  variant="classic"
                  photoSwipe={false}
                  prefetch={false}
                  className="h-full"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Carousel Control Buttons UNDER THE CARDS */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <CarouselPrevious className="static translate-x-0 translate-y-0 h-12 w-12 rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white hover:border-[var(--color-ink)] transition-colors duration-300 cursor-pointer active:scale-95" />
          <CarouselNext className="static translate-x-0 translate-y-0 h-12 w-12 rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white hover:border-[var(--color-ink)] transition-colors duration-300 cursor-pointer active:scale-95" />
        </div>
      </Carousel>
    </div>
  );
}
