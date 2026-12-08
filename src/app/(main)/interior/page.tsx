import { readInteriorProjects } from "@/lib/interiorStore";
import HeroSection from "./_components/HeroSection";
import AboutSection from "./_components/AboutSection";
import ProjectsSection from "./_components/ProjectsSection";
import ServicesSection from "./_components/ServicesSection";
import ContactSection from "./_components/ContactSection";
import { getCmsSections } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return pageMetadata({
    path: "/interior",
    cmsSlug: "interior",
    title: "Interior Design Studio in Goa",
    description: "Pink Papaya's interior design studio creates refined, livable homes and holiday rentals in Goa — from concept and styling to complete turnkey projects."
  });
}

export default async function InteriorPage() {
  const [projects, cms] = await Promise.all([readInteriorProjects(), getCmsSections("interior")]);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection c={cms.hero} />
      <AboutSection c={cms.about} />
      <ProjectsSection projects={projects} c={cms.projects} />
      <ServicesSection c={cms.services} />
      <ContactSection c={cms.contact} />
    </div>
  );
}
