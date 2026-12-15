import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteriorHero from "./InteriorHero";

export default function HeroSection({ c, hasProjects }: { c: Record<string, string>; hasProjects: boolean }) {
  return (
    <InteriorHero title={c.title} image={c.image || "/images/coastal-calm.png"} imageAlt="Living room designed by Pink Papaya Studio">
      {c.description && (
        <p className="mt-3 sm:mt-5 lg:mt-[clamp(1rem,3vh,2rem)] max-w-[540px] font-sans text-[14.5px] max-sm:[@media(max-height:600px)]:text-[13px] max-sm:[@media(max-height:600px)]:mt-2 sm:text-[17px] lg:text-[clamp(15px,1.2vw,18px)] leading-[1.55] sm:leading-[1.65] text-[var(--color-ink-soft)]">
          {c.description}
        </p>
      )}
      <div className="mt-5 max-sm:[@media(max-height:600px)]:mt-3 sm:mt-7 lg:mt-[clamp(1.25rem,4vh,2.5rem)] flex flex-wrap gap-3">
        <Link href={c.buttonHref || "#enquire"} className="pp-btn pp-btn--dark">
          {c.buttonLabel || "Enquire Now"} <ArrowRight className="w-4 h-4" />
        </Link>
        {hasProjects && (
          <Link href="#projects" className="pp-btn pp-btn--ghost !hidden sm:!inline-flex">
            Our projects
          </Link>
        )}
      </div>
    </InteriorHero>
  );
}
