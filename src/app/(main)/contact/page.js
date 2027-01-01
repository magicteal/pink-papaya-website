import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Accent from "@/components/ui/Accent";
import ContactForm from "./_components/ContactForm";
import ContactChannels from "./_components/ContactChannels";
import { getCmsSections } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return pageMetadata({
    path: "/contact",
    cmsSlug: "contact",
    title: "Contact Us",
    description: "Get in touch with Pink Papaya Stays for bookings, partnerships or interior projects. Call, WhatsApp or email our team in Goa."
  });
}

export default async function ContactPage() {
  const { page: c } = await getCmsSections("contact");
  return (
    <main className="bg-white min-h-screen font-sans">
      <PageHeader title={c.title || "Get In *Touch*"} />

      <section className="pp-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start py-12 sm:py-16 lg:py-20">
        {/* Left: Contact Info */}
        <div className="lg:col-span-5">
          <Reveal y={14}>
            <h2 className="pp-h3 text-[var(--color-ink)]">
              <Accent text={c.subheading || "Pink Papaya *Stays*"} />
            </h2>
          </Reveal>
          <ContactChannels phone={c.phone} email={c.email} whatsappText={c.whatsappText} whatsappUrl={c.whatsappUrl} />
        </div>

        {/* Right: Contact Form */}
        <Reveal y={24} delay={0.2} className="lg:col-span-7">
          <div className="rounded-[28px] bg-[var(--color-sand)] p-6 sm:p-10 md:p-12">
            <ContactForm />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
