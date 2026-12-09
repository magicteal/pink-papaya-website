"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/utils";
import Container from "@/components/Container";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, Mail, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "HOME" },
  { href: "/stays", label: "EXPLORE STAYS" },
  { href: "/partner-with-us", label: "PARTNER WITH US" },
  { href: "/about", label: "ABOUT US" },
];

export default function Navbar({ className }: { className?: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  const lastScrollY = useRef(0);
  const contactBtnRef = useRef<HTMLButtonElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 30);

      if (currentScrollY <= 20) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 60) {
        // Scrolling DOWN -> hide navbar
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling UP -> show navbar
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sticky panels (e.g. the stays filter) sit just under the bar, and rise when it hides.
  useEffect(() => {
    document.documentElement.style.setProperty("--pp-sticky-top", visible || menuOpen ? "6.5rem" : "1.5rem");
  }, [visible, menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setContactOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      const t = e.target as Node;
      if (
        contactOpen &&
        contactRef.current &&
        contactBtnRef.current &&
        !contactRef.current.contains(t) &&
        !contactBtnRef.current.contains(t)
      ) {
        setContactOpen(false);
      }
      if (
        menuOpen &&
        mobileMenuRef.current &&
        menuBtnRef.current &&
        !mobileMenuRef.current.contains(t) &&
        !menuBtnRef.current.contains(t)
      ) {
        setMenuOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setContactOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [contactOpen, menuOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href) ?? false;
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ease-in-out pt-4 sm:pt-5 lg:pt-7 px-4 sm:px-5 lg:px-7 pointer-events-none",
        visible || menuOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none",
        className
      )}
    >
      <div
        className={cn(
          "w-full mx-auto bg-white/85 backdrop-blur-xl backdrop-saturate-150 border border-white/60 transition-[background-color,box-shadow,border-radius] duration-300 ease-out pointer-events-auto px-4 sm:px-5 md:px-7 2xl:px-9 py-1.5 sm:py-2 2xl:py-3",
          menuOpen ? "rounded-[24px]" : "rounded-[29px] lg:rounded-full",
          scrolled ? "shadow-[0_10px_40px_-12px_rgba(22,50,60,0.25)] bg-white/92" : "shadow-[0_4px_24px_-8px_rgba(22,50,60,0.18)]"
        )}
      >
        <div className="flex items-center justify-between relative">
          {/* Logo */}
          <Link href="/" className="shrink-0 z-10 flex items-center">
            <Image
              src="/logo-files/logo-black.svg"
              alt="Pink Papaya"
              width={140}
              height={40}
              priority
              className="h-auto w-[98px] sm:w-[115px] md:w-[125px] 2xl:w-[145px] transition-opacity duration-300"
            />
          </Link>

          {/* Desktop nav — centered */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 lg:gap-8 2xl:gap-11 font-sans">
            {NAV_ITEMS.map((it) => {
              const active = isActive(it.href);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={cn(
                    "text-[12px] lg:text-[12.5px] 2xl:text-[13.5px] font-semibold tracking-[0.14em] uppercase transition-colors group relative py-0.5",
                    active
                      ? "text-[var(--color-papaya)]"
                      : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                  )}
                >
                  {it.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-[2px] bg-[var(--color-papaya)] transition-[width] duration-300 ease-out rounded-full",
                      active ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Contact dropdown (Desktop only) */}
            <div className="relative hidden lg:block">
              <button
                ref={contactBtnRef}
                type="button"
                className="bg-[var(--color-papaya)] hover:bg-[var(--color-papaya-deep)] active:scale-95 text-white rounded-full px-4.5 sm:px-5.5 2xl:px-7 py-2 sm:py-2.5 2xl:py-3 text-[11px] sm:text-[11.5px] 2xl:text-[12.5px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 hover:shadow-[0_8px_20px_-6px_rgba(196,112,79,0.6)] cursor-pointer font-sans"
                onClick={() => setContactOpen((v) => !v)}
                aria-expanded={contactOpen}
                aria-haspopup="true"
              >
                GET IN TOUCH
              </button>

              {contactOpen && (
                <div
                  ref={contactRef}
                  className="absolute right-0 top-full mt-3 w-[310px] max-w-[calc(100vw-32px)] rounded-2xl bg-white border border-[var(--color-line)] shadow-[0_12px_36px_rgba(0,0,0,0.12)] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <a
                    href="tel:+919226591522"
                    className="flex items-center gap-3 px-5 py-4 text-[13px] text-[var(--color-ink)] hover:bg-[var(--color-sand)] transition-all duration-200 font-sans"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-sand)]">
                      <Phone size={13} className="text-[var(--color-papaya)]" />
                    </span>
                    <span className="font-semibold text-[var(--color-ink)]">+91 9226591522</span>
                  </a>
                  <div className="h-px bg-[var(--color-line)] mx-5" />
                  <a
                    href="mailto:reservations@pinkpapayastays.com"
                    className="flex items-center gap-3 px-5 py-4 hover:bg-[var(--color-sand)] transition-all duration-200 font-sans min-w-0 overflow-hidden"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-sand)]">
                      <Mail size={13} className="text-[var(--color-papaya)]" />
                    </span>
                    <span className="text-[12px] text-[var(--color-ink)] font-medium truncate min-w-0">reservations@pinkpapayastays.com</span>
                  </a>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              ref={menuBtnRef}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full text-[var(--color-ink)] hover:text-[var(--color-ink)] hover:bg-[var(--color-sand)] transition-colors cursor-pointer"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          ref={mobileMenuRef}
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            menuOpen ? "max-h-[400px] opacity-100 pt-4 mt-3 border-t border-[var(--color-line)]" : "max-h-0 opacity-0"
          )}
        >
          <nav className="flex flex-col font-sans divide-y divide-[var(--color-line)]">
            {NAV_ITEMS.map((it) => {
              const active = isActive(it.href);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "py-3 text-[13px] tracking-wider uppercase font-semibold transition-colors",
                    active
                      ? "text-[var(--color-papaya)]"
                      : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                  )}
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 pb-2 flex flex-col gap-3">
            <button
              type="button"
              className="w-full justify-center bg-[var(--color-papaya)] hover:bg-[var(--color-papaya-deep)] text-white rounded-full py-3 text-xs font-semibold tracking-wider uppercase shadow-sm font-sans"
              onClick={() => setContactOpen(!contactOpen)}
            >
              GET IN TOUCH
            </button>
            {contactOpen && (
              <div className="flex flex-col gap-2 pt-2 text-xs text-[var(--color-ink-soft)] font-sans px-1">
                <a href="tel:+919226591522" className="flex items-center gap-2 hover:text-[var(--color-papaya)]">
                  <Phone size={13} className="text-[var(--color-papaya)]" /> +91 9226591522
                </a>
                <a href="mailto:reservations@pinkpapayastays.com" className="flex items-center gap-2 hover:text-[var(--color-papaya)]">
                  <Mail size={13} className="text-[var(--color-papaya)]" /> reservations@pinkpapayastays.com
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

