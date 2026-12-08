import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/utils/utils";

export type Feedback = {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  rating: number;
  text: string;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function titleCase(name: string) {
  return name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function FeedbackCard({
  feedback,
  className,
}: {
  feedback: Feedback;
  className?: string;
}) {
  const rating = feedback.rating ?? 5;
  const text = feedback.text.trim().replace(/^"|"$/g, "");

  return (
    <figure
      className={cn(
        "relative h-full w-full rounded-[24px] bg-white border border-[var(--color-line)] p-7 sm:p-8 flex flex-col select-none",
        "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(22,50,60,0.4)]",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span aria-hidden className="font-display text-[64px] leading-[0.6] text-[var(--color-papaya)]">
          &ldquo;
        </span>
        <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={cn(
                "h-3.5 w-3.5",
                i < rating ? "fill-[var(--color-papaya)] text-[var(--color-papaya)]" : "text-[var(--color-line)]"
              )}
            />
          ))}
        </div>
      </div>

      <blockquote className="mt-6 flex-1 font-display text-[19px] sm:text-[20px] leading-[1.5] text-[var(--color-ink)]">
        {text}
      </blockquote>

      <figcaption className="mt-7 pt-5 border-t border-[var(--color-line)] flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-blush)] font-sans text-[13px] font-semibold tracking-wide text-[var(--color-papaya-deep)]">
          {initials(feedback.name)}
        </span>
        <span className="flex flex-col font-sans">
          <span className="text-[15px] font-semibold text-[var(--color-ink)]">{titleCase(feedback.name)}</span>
          <span className="text-[13px] text-[var(--color-muted)]">{feedback.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
