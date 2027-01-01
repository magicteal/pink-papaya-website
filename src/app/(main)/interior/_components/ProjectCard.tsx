"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InteriorProject } from "@/data/interior";
import { calmCase } from "@/lib/interiorText";
import { isPreOptimizedMedia } from "@/lib/media-url";

const FALLBACK = "/images/coastal-calm.png";

/** Photo card: title and tagline on the photo; on desktop the description slides open on hover. */
export default function ProjectCard({ project, sizes }: { project: InteriorProject; sizes: string }) {
  const [src, setSrc] = useState(project.imageUrl || FALLBACK);

  return (
    <Link
      href={`/interior/${project.id}`}
      className="group relative isolate flex h-full w-full flex-col justify-end overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[var(--color-ink-deep)] text-white"
    >
      <Image
        src={src}
        alt={calmCase(project.headline) || project.title}
        fill
        sizes={sizes}
        unoptimized={isPreOptimizedMedia(src)}
        onError={() => src !== FALLBACK && setSrc(FALLBACK)}
        className="-z-10 object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgba(14,35,43,0.9)] via-[rgba(14,35,43,0.25)] to-transparent" />

      <span className="absolute right-4 top-4 sm:right-6 sm:top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--color-papaya)]">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      <div className="p-5 sm:p-8">
        <h3 className="font-display text-[clamp(1.6rem,2.5vw,2.3rem)] leading-tight">{calmCase(project.headline) || project.title}</h3>
        {project.tagline && <p className="mt-1 font-display italic text-[16px] sm:text-[18px] text-[#F2C3AE]">{project.tagline}</p>}
        {project.description && (
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
            <p className="overflow-hidden font-sans text-[14.5px] sm:text-[15px] leading-relaxed text-white/85 max-w-md">
              <span className="block pt-2.5">{project.description}</span>
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}
