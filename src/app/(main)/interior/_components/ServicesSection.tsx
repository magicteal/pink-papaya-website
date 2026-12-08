"use client";

import { Layers, Sofa, ClipboardCheck, MonitorSmartphone, MessagesSquare, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import FeatureList from "@/components/ui/FeatureList";

const ICONS = [Layers, Sofa, ClipboardCheck, MonitorSmartphone, MessagesSquare, Sparkles];

export default function ServicesSection({ c }: { c: Record<string, string> }) {
  const SERVICES = ICONS.map((icon, i) => ({ icon, title: c[`service${i + 1}`] ?? "" })).filter((s) => s.title.trim());
  return (
    <section className="bg-[var(--color-sand)] pp-section">
      <div className="pp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading title={c.heading || "*Services*"} description={c.description || undefined} />
          </div>
          <div className="lg:col-span-8">
            <FeatureList items={SERVICES} columns={2} size="sm" />
          </div>
        </div>

        {c.closing && (
          <div className="mt-12 md:mt-20 mx-auto max-w-3xl text-center">
            <MaskedHeading
              as="h3"
              text={c.closing}
              className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.3] text-[var(--color-ink)]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
