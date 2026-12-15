import { readInteriorProjects } from "@/lib/interiorStore";
import HeroSection from "./_components/HeroSection";
import AboutSection from "./_components/AboutSection";
import PrinciplesSection from "./_components/PrinciplesSection";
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
  const [projects, cms, contactCms] = await Promise.all([
    readInteriorProjects(),
    getCmsSections("interior"),
    getCmsSections("contact"),
  ]);

  const services = [1, 2, 3, 4, 5, 6].map((n) => (cms.services[`service${n}`] ?? "").trim()).filter(Boolean);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection c={cms.hero} hasProjects={projects.length > 0} />
      <AboutSection c={cms.about} hero={cms.hero} />
      <PrinciplesSection c={cms.about} hero={cms.hero} />
      <ProjectsSection projects={projects} c={cms.projects} />
      <ServicesSection c={cms.services} />
      <ContactSection c={cms.contact} services={services} details={contactCms.page} />
    </div>
  );
}
