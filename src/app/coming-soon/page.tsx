import { Instagram } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export const metadata = {
  title: "Pink Papaya Stays | Coming Soon",
  description: "Curated Luxury Villas & Heritage Holiday Homes in Goa. Follow @pinkpapayastays on Instagram.",
};

export default function ComingSoonPage() {
  return (
    <main className="min-h-[100dvh] w-full bg-[var(--color-sand)] text-[var(--color-ink)] flex flex-col items-center justify-between p-6 sm:p-12 relative overflow-hidden font-sans">
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(700px,120vw)] h-[min(700px,120vw)] rounded-full bg-[var(--color-blush)] opacity-70 blur-[120px] pointer-events-none" />
      <div aria-hidden className="absolute top-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[var(--color-papaya)]/10 blur-[140px] pointer-events-none" />

      <div aria-hidden="true" />

      <section className="w-full max-w-4xl mx-auto flex flex-col items-center text-center z-10 my-auto py-8">
        <MaskedHeading
          as="h1"
          text="Something Extraordinary *Is Arriving Soon.*"
          animateOnMount
          delay={0.2}
          className="pp-display text-[var(--color-ink)]"
        />

        <Reveal y={14} delay={0.8}>
          <p className="pp-lead mt-6 sm:!text-[19px] max-w-xl mx-auto">
            Curated luxury villas &amp; heritage holiday homes across Goa. Follow our journey on Instagram for exclusive sneak peeks.
          </p>
        </Reveal>

        <Reveal y={14} delay={1}>
          <a
            href="https://www.instagram.com/pinkpapayastays/"
            target="_blank"
            rel="noopener noreferrer"
            className="pp-btn pp-btn--dark mt-10"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @pinkpapayastays</span>
          </a>
        </Reveal>
      </section>

      <footer className="w-full text-center text-[13px] text-[var(--color-muted)] z-10 py-2">
        <p>© {new Date().getFullYear()} Pink Papaya Stays. All rights reserved.</p>
      </footer>
    </main>
  );
}
