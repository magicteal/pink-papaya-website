import SectionHeading from "@/components/ui/SectionHeading";
import type { InteriorProject } from "@/data/interior";
import ProjectCard from "./ProjectCard";
import SwipeGrid from "./SwipeGrid";

export default function ProjectsSection({ projects, c }: { projects: InteriorProject[]; c: Record<string, string> }) {
  if (projects.length === 0) return null;
  return (
    <section id="projects" className="bg-white pp-section">
      <div className="pp-container">
        <SectionHeading
          title={c.heading || "*Projects*"}
          description={c.description || undefined}
          action={
            c.note ? <p className="font-sans text-[14px] leading-relaxed text-[var(--color-muted)] lg:text-right lg:max-w-[220px]">{c.note}</p> : undefined
          }
          className="mb-7 sm:mb-12"
        />
        <SwipeGrid label="project">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} sizes="(max-width: 640px) 82vw, (max-width: 1024px) 45vw, 58vw" />
          ))}
        </SwipeGrid>
      </div>
    </section>
  );
}
