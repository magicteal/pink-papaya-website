import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SplitHero from "./SplitHero";

export default function HeroSection({ c, hasProjects }: { c: Record<string, string>; hasProjects: boolean }) {
  return (
    <SplitHero title={c.title} image={c.image || "/images/coastal-calm.png"} imageAlt="Living room designed by Pink Papaya Studio">
      {c.description && (
        <p className="mt-4 lg:mt-7 max-w-[500px] font-sans text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-white/80">
          {c.description}
        </p>
      )}
      <div className="mt-6 lg:mt-9 flex flex-wrap gap-3">
        <Link href={c.buttonHref || "#enquire"} className="pp-btn pp-btn--primary max-sm:flex-1 max-sm:!px-3 max-[360px]:!text-[11px] max-[360px]:!tracking-[0.06em] whitespace-nowrap">
          {c.buttonLabel || "Enquire Now"} <ArrowRight className="w-4 h-4 max-[360px]:hidden" />
        </Link>
        {hasProjects && (
          <Link
            href="#projects"
            className="pp-btn max-sm:flex-1 max-sm:!px-3 max-[360px]:!text-[11px] max-[360px]:!tracking-[0.06em] whitespace-nowrap border border-white/40 text-white hover:bg-white hover:text-[var(--color-ink)]"
          >
            Our projects
          </Link>
        )}
      </div>
    </SplitHero>
  );
}
