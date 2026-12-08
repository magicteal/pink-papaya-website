
import { getInteriorProjectById, readInteriorProjects } from "@/lib/interiorStore";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";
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
  const [project, cms] = await Promise.all([getInteriorProjectById(params.id), getCmsSections("interior")]);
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
  const title = project.headline || project.title;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Interior", path: "/interior" },
          { name: project.title, path: `/interior/${project.id}` },
        ])}
      />
      <section className="bg-white pt-28 sm:pt-28 lg:pt-32 pb-[clamp(2.5rem,4.5vw,4.5rem)]">
        <div className="pp-container">
          <Reveal y={8}>
            <Link href="/interior" className="pp-link inline-flex items-center gap-2 mb-10">
              <ArrowLeft className="w-4 h-4" /> All projects
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Image */}
            <div className="lg:col-span-6">
              <Reveal y={30} duration={1.1}>
                <div className="relative w-full aspect-square overflow-hidden rounded-[28px] bg-[var(--color-sand)]">
                  <div
                    className="absolute inset-0 bg-cover bg-center pp-kenburns"
                    style={{ backgroundImage: `url(${project.imageUrl ? project.imageUrl : fallback})` }}
                  />
                </div>
              </Reveal>
            </div>

            {/* Copy */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              {project.badge ? (
                <Reveal y={8}>
                  <span className="inline-block rounded-full border border-[var(--color-line)] px-4 py-1.5 font-sans text-[13px] text-[var(--color-ink-soft)] mb-6">
                    {project.badge}
                  </span>
                </Reveal>
              ) : null}
              <MaskedHeading
                as="h1"
                text={title}
                animateOnMount
                delay={0.15}
                className="pp-h2 text-[var(--color-ink)]"
              />
              {project.tagline ? (
                <Reveal y={10} delay={0.35}>
                  <p className="mt-4 font-display italic text-[clamp(1.4rem,2.2vw,1.9rem)] text-[var(--color-papaya)]">
                    {project.tagline}
                  </p>
                </Reveal>
              ) : null}
              {project.longDescription?.length ? (
                <div className="flex flex-col gap-4 mt-8">
                  {project.longDescription.map((para, idx) => (
                    <Reveal key={idx} y={12} delay={0.45 + idx * 0.06}>
                      <p className="pp-lead">{para}</p>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* All Photos */}
      {project.photos?.length ? (
        <section className="pp-section bg-[var(--color-sand)]">
          <div className="pp-container">
            <MaskedHeading text="All *Photos*" className="pp-h2 text-[var(--color-ink)] mb-10 md:mb-12" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
              {project.photos.slice(0, 6).map((src, i) => (
                <Reveal key={i} y={24} delay={(i % 3) * 0.08}>
                  <div className="group relative w-full aspect-square overflow-hidden rounded-[16px] md:rounded-[22px] bg-[var(--color-line)]">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      style={{ backgroundImage: `url(${src ? src : fallback})` }}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Before and After */}
      {project.beforeAfter?.length ? (
        <section className="pp-section bg-white">
          <div className="pp-container">
            <MaskedHeading text="Before and *After*" className="pp-h2 text-[var(--color-ink)] mb-10 md:mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {project.beforeAfter.slice(0, 2).map((src, i) => (
                <Reveal key={i} y={24} delay={i * 0.1}>
                  <figure>
                    <div className="relative w-full aspect-[3/2] overflow-hidden rounded-[24px] bg-[var(--color-sand)]">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${src ? src : fallback})` }}
                      />
                    </div>
                  </figure>
                </Reveal>
              ))}
            </div>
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
