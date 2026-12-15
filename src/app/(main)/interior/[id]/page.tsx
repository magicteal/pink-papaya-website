
import { getInteriorProjectById, readInteriorProjects } from "@/lib/interiorStore";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import InteriorHero from "../_components/InteriorHero";
import SwipeGrid from "../_components/SwipeGrid";
import ProjectCard from "../_components/ProjectCard";
import ProjectPhoto from "../_components/ProjectPhoto";
import { calmCase } from "@/lib/interiorText";
import CtaBanner from "@/components/ui/CtaBanner";
import { bannerPhotos } from "@/lib/cms/bannerPhotos";
import { getCmsSections } from "@/lib/cms/content";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd, toDescription } from "@/lib/seo";

export async function generateMetadata(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = await getInteriorProjectById(params.id);

  if (!project) {
    return { title: "Project not found", robots: { index: false, follow: true } };
  }

  return pageMetadata({
    path: `/interior/${project.id}`,
    title: `${project.title} · Interior Design Project`,
    description:
      toDescription([project.tagline, project.description || [project.longDescription].flat().join(" ")].filter(Boolean).join(". ").replace(/\.{2,}/g, ".")) ||
      `Discover the ${project.title} interior design project by Pink Papaya.`,
    image: project.imageUrl,
  });
}

export default async function InteriorDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const [project, projects, cms] = await Promise.all([
    getInteriorProjectById(params.id),
    readInteriorProjects(),
    getCmsSections("interior"),
  ]);
  const cta = cms.project_cta;
  if (!project) {
    return (
      <div className="pp-container pt-40 pb-24 text-center">
        <h1 className="pp-h2 text-[var(--color-ink)]">Project not <em>found</em></h1>
        <Link href="/interior" className="pp-btn pp-btn--dark mt-8">
          Back to Interior <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const fallback = "/images/coastal-calm.png";
  const title = calmCase(project.headline) || project.title;
  const story = [project.longDescription ?? []].flat().filter(Boolean);
  const photos = (project.photos ?? []).filter(Boolean).slice(0, 6);
  const beforeAfter = (project.beforeAfter ?? []).filter(Boolean).slice(0, 2);
  const others = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Interior", path: "/interior" },
          { name: project.title, path: `/interior/${project.id}` },
        ])}
      />
      <InteriorHero
        title={title}
        image={project.imageUrl || fallback}
        imageAlt={title}
        onPhoto={
          <Link
            href="/interior#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-4 font-sans text-[14px] text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-ink)] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
        }
      >
        {project.tagline && (
          <p className="mt-2 lg:mt-4 font-display italic text-[clamp(1.2rem,1.9vw,1.7rem)] leading-snug text-[var(--color-papaya)]">{project.tagline}</p>
        )}
        {project.description && (
          <p className="mt-4 lg:mt-6 max-w-[460px] font-sans text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-[var(--color-ink-soft)]">
            {project.description}
          </p>
        )}
        {project.badge && <p className="mt-5 lg:mt-8 font-sans text-[14px] text-[var(--color-muted)]">{calmCase(project.badge)}</p>}
      </InteriorHero>

      {story.length ? (
        <section className="bg-white pp-section">
          <div className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-16">
            <div className="lg:col-span-4">
              <MaskedHeading text="The *design*" className="pp-h2" />
            </div>
            <div className="lg:col-span-8 max-w-[760px]">
              {story.map((para, i) => (
                <Reveal key={i} y={18} delay={i * 0.08} duration={0.9}>
                  <p
                    className={
                      i === 0
                        ? "font-display text-[clamp(1.3rem,2vw,1.85rem)] leading-[1.4] text-[var(--color-ink)]"
                        : "pp-lead mt-5 sm:mt-7"
                    }
                  >
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {photos.length ? (
        <section className="pp-section bg-[var(--color-sand)]">
          <div className="pp-container">
            <MaskedHeading text="All *Photos*" className="pp-h2 mb-6 sm:mb-10" />
            <SwipeGrid label="photo">
              {photos.map((src, i) => (
                <ProjectPhoto key={i} src={src} alt={`${title}, photo ${i + 1}`} />
              ))}
            </SwipeGrid>
          </div>
        </section>
      ) : null}

      {beforeAfter.length === 2 ? (
        <section className="pp-section bg-white">
          <div className="pp-container">
            <MaskedHeading text="Before and *After*" className="pp-h2 mb-6 sm:mb-10" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
              {beforeAfter.map((src, i) => (
                <Reveal key={i} y={28} delay={i * 0.12} duration={1}>
                  <figure className="relative aspect-[4/3]">
                    <ProjectPhoto src={src} alt={`${title}, ${i === 0 ? "before" : "after"}`} />
                    <figcaption className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 font-sans text-[13px] font-medium text-[var(--color-ink)]">
                      {i === 0 ? "Before" : "After"}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {others.length ? (
        <section className="pp-section bg-[var(--color-sand)]">
          <div className="pp-container">
            <MaskedHeading text="More *projects*" className="pp-h2 mb-6 sm:mb-10" />
            <SwipeGrid label="project">
              {others.map((p) => (
                <ProjectCard key={p.id} project={p} sizes="(max-width: 640px) 82vw, (max-width: 1024px) 45vw, 58vw" />
              ))}
            </SwipeGrid>
          </div>
        </section>
      ) : null}

      {/* Contact CTA */}
      <CtaBanner
        title={cta.title}
        description={cta.description || undefined}
        href={cta.buttonHref || "/contact"}
        label={cta.buttonLabel || "Get in touch"}
        photos={bannerPhotos(cta.photos)}
      />
    </>
  );
}
