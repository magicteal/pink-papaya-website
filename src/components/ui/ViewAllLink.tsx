import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/utils";

/** Compact "View all →" link: label plus a round slanted-arrow badge that fills on hover. */
export default function ViewAllLink({
  href,
  label = "View all",
  className,
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-2.5 font-sans text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink)] whitespace-nowrap",
        className
      )}
    >
      {/* Very narrow phones: the round arrow alone, so it stays beside the heading. */}
      <span aria-hidden className="hidden min-[370px]:inline transition-colors duration-300 group-hover:text-[var(--color-papaya)]">
        {label}
      </span>
      <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--color-ink)]/15 bg-white text-[var(--color-ink)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[var(--color-papaya)] group-hover:bg-[var(--color-papaya)] group-hover:text-white group-hover:rotate-45">
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
      </span>
    </Link>
  );
}
