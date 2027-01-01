"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { PiInstagramLogo } from "react-icons/pi";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Editable from the CMS (Stay Detail → Booking Card). Empty values fall back to the defaults. */
export type BookingContent = {
  reserveLabel?: string;
  phone?: string;
  email?: string;
  instagramLabel?: string;
  instagramUrl?: string;
  ctaLabel?: string;
};

const DEFAULTS: Required<BookingContent> = {
  reserveLabel: "Reserve this stay",
  phone: "+91 9226591522",
  email: "reservations@pinkpapayastays.com",
  instagramLabel: "Connect on Instagram",
  instagramUrl: "https://www.instagram.com/pinkpapayastays/",
  ctaLabel: "Enquire now",
};

export default function BookingWidget({
  pricePerNight = "",
  content,
}: {
  pricePerNight?: string;
  content?: BookingContent;
}) {
  const hasPrice = /\d/.test(pricePerNight);
  const c: Required<BookingContent> = { ...DEFAULTS };
  for (const [k, v] of Object.entries(content ?? {})) {
    if (typeof v === "string" && v.trim() !== "") c[k as keyof BookingContent] = v.trim();
  }
  const tel = `tel:${c.phone.replace(/[^\d+]/g, "")}`;

  // Phones: a slim bottom bar with the price and Enquire, shown while the full card is off screen.
  const cardRef = useRef<HTMLDivElement>(null);
  const [barVisible, setBarVisible] = useState(false);
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setBarVisible(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (barVisible) root.dataset.ppBar = "1";
    else delete root.dataset.ppBar;
    return () => {
      delete root.dataset.ppBar;
    };
  }, [barVisible]);

  return (
    <>
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
      className="sticky transition-[top] duration-500"
      style={{ top: "var(--pp-sticky-top, 6.5rem)" }}
    >
      <div className="rounded-[24px] border border-[var(--color-line)] bg-white shadow-[0_30px_70px_-40px_rgba(22,50,60,0.45)] overflow-hidden font-sans">
        {/* Price header */}
        <div className="relative px-6 sm:px-7 pt-7 pb-6 bg-[var(--color-ink)] text-white overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--color-papaya)]/25 blur-3xl"
          />
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/60">
            {hasPrice ? "Starting from" : "Pricing"}
          </p>
          <p className={`mt-2 font-display leading-none ${hasPrice ? "text-[34px] sm:text-[40px]" : "text-[28px] sm:text-[32px]"}`}>
            {hasPrice ? pricePerNight.replace(/\$/g, "₹") : "Price on request"}
          </p>
          {hasPrice && <p className="mt-2 text-[13px] text-white/60">per night · taxes included</p>}
        </div>

        {/* Contact options */}
        <div className="px-6 sm:px-7 py-6 flex flex-col gap-2.5">
          <p className="text-[13px] text-[var(--color-ink-soft)] mb-1.5">{c.reserveLabel}</p>
          <ContactRow href={tel} icon={<Phone className="w-4 h-4" strokeWidth={1.75} />}>
            {c.phone}
          </ContactRow>
          <ContactRow href={`mailto:${c.email}`} icon={<Mail className="w-4 h-4" strokeWidth={1.75} />}>
            {c.email}
          </ContactRow>
          <ContactRow href={c.instagramUrl} external icon={<PiInstagramLogo className="w-[18px] h-[18px]" />}>
            {c.instagramLabel}
          </ContactRow>
        </div>

        {/* CTA */}
        <div className="px-6 sm:px-7 pb-7">
          <a href={`mailto:${c.email}`} className="pp-btn pp-btn--primary w-full justify-center">
            {c.ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>

    {/* Phone bottom bar */}
    <div
      aria-hidden={!barVisible}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-white/95 backdrop-blur-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(22,50,60,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] font-sans ${
        barVisible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
            {hasPrice ? "From / night" : "Pricing"}
          </p>
          <p className="truncate font-display text-[19px] leading-tight text-[var(--color-ink)]">
            {hasPrice ? pricePerNight.replace(/\$/g, "₹") : "Price on request"}
          </p>
        </div>
        <a
          href={tel}
          tabIndex={barVisible ? 0 : -1}
          aria-label={`Call ${c.phone}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink)]"
        >
          <Phone className="h-4 w-4" strokeWidth={1.75} />
        </a>
        <a
          href={`mailto:${c.email}`}
          tabIndex={barVisible ? 0 : -1}
          className="pp-btn pp-btn--primary !h-11 !px-5 shrink-0"
        >
          {c.ctaLabel}
        </a>
      </div>
    </div>
    </>
  );
}

function ContactRow({
  href,
  icon,
  external,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-2xl border border-[var(--color-line)] px-3.5 py-3 text-[13.5px] text-[var(--color-ink)] transition-colors duration-300 hover:border-[var(--color-papaya)]/50 hover:bg-[var(--color-sand)]/60 min-w-0"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-blush)]/60 text-[var(--color-papaya)] transition-colors duration-300 group-hover:bg-[var(--color-papaya)] group-hover:text-white">
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </a>
  );
}
