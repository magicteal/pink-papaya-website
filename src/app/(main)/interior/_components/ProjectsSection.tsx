"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { InteriorProject } from "@/data/interior";

export default function ProjectsSection({ projects, c }: { projects: InteriorProject[]; c: Record<string, string> }) {
  if (projects.length === 0) return null;

  const leftCol = projects.filter((_, i) => i % 2 === 0);
  const rightCol = projects.filter((_, i) => i % 2 === 1);

  return (
    <section className="bg-white pp-section">
      <div className="pp-container">

        {/* Header row */}
        <SectionHeading
          title={c.heading || "*Projects*"}
          description={c.description || undefined}
          action={c.note ? <p className="font-sans text-[13px] text-[var(--color-muted)] md:text-right max-w-[220px]">{c.note}</p> : undefined}
          className="mb-7 sm:mb-12 md:mb-16"
        />

        {/* Staggered 2-col grid */}
        <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 md:gap-x-10 lg:gap-x-16 items-start">
          {/* Left column */}
          <div className="flex flex-col gap-7 sm:gap-12">
            {leftCol.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.1}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          {/* Right column — offset down */}
          <div className="flex flex-col gap-7 sm:gap-12 mt-14 md:mt-40">
            {rightCol.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.1 + 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: InteriorProject }) {
  const defaultImage = "/images/coastal-calm.png";
  const initialImg = project.imageUrl ? project.imageUrl : defaultImage;
  const [imgSrc, setImgSrc] = useState(initialImg);

  return (
    <Link href={`/interior/${project.id}`} className="group block">
      <div
        className="relative w-full overflow-hidden bg-[var(--color-sand)] rounded-[16px] sm:rounded-[24px]"
        style={{ aspectRatio: "3 / 4" }}
      >
        <Image
          src={imgSrc}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          onError={() => setImgSrc("/images/coastal-calm.png")}
        />
      </div>
      <h3
        className="font-display font-normal text-[var(--color-ink)] mt-3 sm:mt-5 text-[17px] sm:text-[clamp(1.5rem,2.2vw,2rem)] leading-tight transition-colors duration-300 group-hover:text-[var(--color-papaya)]"
      >
        {project.headline || project.title}
      </h3>
      {project.tagline && (
        <span className="font-display italic text-[var(--color-papaya)] text-[14px] sm:text-[18px] mt-1 block">
          {project.tagline}
        </span>
      )}
      {project.description && (
        <p className="font-sans text-[var(--color-ink-soft)] text-[13px] sm:text-[15px] leading-relaxed mt-1.5 sm:mt-2 line-clamp-2">
          {project.description}
        </p>
      )}
    </Link>
  );
}
