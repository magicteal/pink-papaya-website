"use client";

import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialsCarousel, {
  type TestimonialsCarouselHandle,
} from "@/components/TestimonialsCarousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

const arrowBtn =
  "w-12 h-12 rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] flex items-center justify-center transition-all duration-300 hover:bg-[var(--color-ink)] hover:border-[var(--color-ink)] hover:text-white active:scale-95 cursor-pointer";

export default function TestimonialsSection({ content }: { content?: any }) {
  const carouselRef = React.useRef<TestimonialsCarouselHandle>(null);

  const heading = content?.heading
    ? content.heading.includes("*")
      ? content.heading
      : content.heading.replace(/(\S+)$/, "*$1*")
    : "From our *guests*";
  const description = content?.description || "Notes from those who've stayed and returned for more";

  return (
    <section className="bg-white pp-section overflow-hidden">
      <div className="pp-container">
        <SectionHeading
          title={heading}
          description={description}
          className="mb-10 sm:mb-14"
          action={
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => carouselRef.current?.prev()} aria-label="Previous testimonial" className={arrowBtn}>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => carouselRef.current?.next()} aria-label="Next testimonial" className={arrowBtn}>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          }
        />
      </div>

      <Reveal y={24}>
        <TestimonialsCarousel ref={carouselRef} className="w-full" />
      </Reveal>
    </section>
  );
}
