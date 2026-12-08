"use client";

import { useEffect, useState } from "react";
import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PiInstagramLogo, PiSpotifyLogo, PiLinktreeLogo } from "react-icons/pi";

const DEFAULTS = {
  tagline: "Thoughtfully designed stays for rest and calm in Goa. Experience the finest curated homes.",
  email: "reservations@pinkpapayastays.com",
  phone: "+91 9226591522",
  instagramUrl: "https://instagram.com/pinkpapayastays",
  spotifyUrl: "https://open.spotify.com/user/31gpo5wly4akyzl22nad4eswknxy?si=tdvrAgcOSaaCw4Z6SEKbSA&utm_source=copy-link",
  linktreeUrl: "https://linktr.ee/pinkpapayastays",
};

export default function Footer() {
  // Footer copy is editable in the CMS (Site-wide → Footer); the defaults show until it loads.
  const [f, setF] = useState(DEFAULTS);
  useEffect(() => {
    let live = true;
    fetch("/api/cms/public/site")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const footer = d?.sections?.footer;
        if (live && footer) setF({ ...DEFAULTS, ...footer });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  return (
    // Kept deliberately light (4% vs. the old 5%, spread out over 24px) — a box-shadow
    // here darkens whatever sits above it, which reads as a soft blend on pages where
    // that's a different color (home's white) but as a faint band on pages where the
    // section above is already this exact cream (/about's CTA). This value is chosen
    // so that band stays subtle rather than trying to eliminate it, since the shadow
    // was specifically asked for as a visual "lift" on every page.
    <footer className="relative w-full bg-[#F6F1EA] text-[var(--color-ink)] pb-24 md:pb-10 pt-12 md:pt-24 font-sans border-t border-[var(--color-line)] z-20">
      
      {/* Wrapper to clip background graphic without clipping the footer's shadow */}
      <Container className="relative z-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-12 md:gap-8">
          {/* Brand & Socials — phones: logo and icons share one row */}
          <div className="col-span-2 md:col-span-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 md:flex md:flex-col md:items-start md:gap-6">
            <Image
              src="/logo-files/logo-black.svg"
              alt="Pink Papaya"
              width={140}
              height={28}
              loading="lazy"
              className="h-auto w-[112px] md:w-[136px]"
            />
            <p className="col-span-2 row-start-2 text-[13.5px] md:text-[14px] text-[var(--color-ink-soft)] max-w-[34ch] md:max-w-[220px] leading-relaxed">
              {f.tagline}
            </p>

            <div className="col-start-2 row-start-1 flex items-center gap-2 md:gap-2.5">
              {[
                { href: f.instagramUrl, Icon: PiInstagramLogo, label: "Instagram" },
                { href: f.spotifyUrl, Icon: PiSpotifyLogo, label: "Spotify" },
                { href: f.linktreeUrl, Icon: PiLinktreeLogo, label: "Linktree" },
              ].filter((s) => s.href).map(({ href, Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink-soft)] bg-white/60 transition-all duration-200 hover:border-[var(--color-papaya)] hover:bg-[var(--color-papaya)] hover:text-white hover:-translate-y-0.5 hover:scale-[1.08] active:scale-[0.95]"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 flex flex-col gap-3.5 md:gap-5">
            <h5 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-papaya)]">
              Explore
            </h5>
            <ul className="flex flex-col gap-2 md:gap-2.5 text-[13.5px] md:text-[14px] text-[var(--color-ink-soft)]">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About us" },
                { href: "/interior", label: "Interior" },
                { href: "/partner-with-us", label: "Partner with us" },
                { href: "/blog", label: "Blog" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link className="hover:text-[var(--color-papaya)] hover:translate-x-1 transition-all duration-200 inline-block" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="md:col-span-3 flex flex-col gap-3.5 md:gap-5">
            <h5 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-papaya)]">
              Collections
            </h5>
            <ul className="flex flex-col gap-2 md:gap-2.5 text-[13.5px] md:text-[14px] text-[var(--color-ink-soft)]">
              {[
                { href: "/stays?cols=luxury-villas", label: "Luxury Villas" },
                { href: "/stays?cols=walk-to-beach", label: "Walk to the Beach" },
                { href: "/stays?cols=expansive-views", label: "Expansive Views" },
                { href: "/stays?cols=romantic-jacuzzi-escapes", label: "Romantic Jacuzzi" },
                { href: "/stays", label: "All Stays" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link className="hover:text-[var(--color-papaya)] hover:translate-x-1 transition-all duration-200 inline-block" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-6 border-t border-[var(--color-line)] pt-7 md:border-0 md:pt-0">
            <div className="flex flex-col gap-3.5 md:gap-5">
              <h5 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-papaya)]">
                Get in Touch
              </h5>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-3 text-[13.5px] md:text-[14px] text-[var(--color-ink-soft)] font-sans">
                <p>
                  <strong className="text-[var(--color-ink)] font-semibold block mb-0.5">Reservations & Enquiries</strong>
                  <a href={`mailto:${f.email}`} className="hover:text-[var(--color-papaya)] transition-colors break-all">{f.email}</a><br/>
                  <a href={`tel:${f.phone.replace(/[^\d+]/g, "")}`} className="hover:text-[var(--color-papaya)] transition-colors">{f.phone}</a>
                </p>
                <p>
                  <strong className="text-[var(--color-ink)] font-semibold block mb-0.5">Office</strong>
                  Pink Papaya Stays,<br/>
                  Vagator, North Goa, 403509
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-9 md:mt-20 border-t border-[var(--color-line)] pt-6 md:pt-8 flex flex-col items-center justify-between gap-3 md:gap-4 md:flex-row text-[10.5px] md:text-[11px] text-[var(--color-muted)] tracking-[0.12em] md:tracking-[0.14em] uppercase font-sans">
          <div className="text-center md:text-left order-2 md:order-1">
            © {new Date().getFullYear()} Pink Papaya Stays. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-6 gap-y-2 order-1 md:order-2">
            <Link className="hover:text-[var(--color-papaya)] transition-colors" href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="hover:text-[var(--color-papaya)] transition-colors" href="/terms-and-conditions">
              Terms and Conditions
            </Link>
            <Link className="hover:text-[var(--color-papaya)] transition-colors" href="/cancellation-and-refund-policy">
              Cancellation Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
