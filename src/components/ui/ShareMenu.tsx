"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Share2, Link2, Check, Mail, MoreHorizontal } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { cn } from "@/utils/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type IconProps = { className?: string };

const FacebookIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
  </svg>
);
const XIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
  </svg>
);
const LinkedInIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.3 3.5a1.9 1.9 0 100 3.9 1.9 1.9 0 000-3.9zM20.4 13.6c0-3-1.6-5-4.3-5-1.4 0-2.4.8-2.8 1.5V8.8H10V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.3v-6.4z" />
  </svg>
);
const TelegramIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M21.4 4.2L2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.4zM9.3 14l8.6-7.6c.4-.3-.1-.5-.6-.2L6.7 13l-.1-.1 2.7 1.1z" />
  </svg>
);
const PinterestIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .8-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.4-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.4 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1 0-2-.5-2.4-1.2l-.6 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1012 2z" />
  </svg>
);

type Target = { label: string; icon: ComponentType<IconProps>; href: (url: string, text: string) => string };

const TARGETS: Target[] = [
  { label: "WhatsApp", icon: WhatsAppIcon, href: (u, t) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}` },
  { label: "Facebook", icon: FacebookIcon, href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}` },
  { label: "X", icon: XIcon, href: (u, t) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}` },
  { label: "LinkedIn", icon: LinkedInIcon, href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}` },
  { label: "Telegram", icon: TelegramIcon, href: (u, t) => `https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}` },
  { label: "Pinterest", icon: PinterestIcon, href: (u, t) => `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(u)}&description=${encodeURIComponent(t)}` },
  { label: "Email", icon: Mail, href: (u, t) => `mailto:?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(u)}` },
];

/** Share button with a popover of every common channel, copy link, and the device share sheet. */
export default function ShareMenu({
  title,
  className,
  iconOnly = false,
}: {
  title: string;
  className?: string;
  /** Round icon-only trigger (used in tight mobile button rows). */
  iconOnly?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canNative, setCanNative] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCanNative(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  // While the menu is open, floating buttons (WhatsApp, the phone booking bar) step aside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.ppSheet = "1";
    return () => {
      delete root.dataset.ppSheet;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const shareText = `${title} · Pink Papaya Stays`;
  const url = () => (typeof window !== "undefined" ? window.location.href : "");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: shareText, url: url() });
      setOpen(false);
    } catch {
      /* dismissed */
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={(e) => {
          // Open upward when there is not enough room below the button.
          const r = e.currentTarget.getBoundingClientRect();
          setOpenUp(window.innerHeight - r.bottom < 340 && r.top > 340);
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={iconOnly ? "Share this stay" : undefined}
        className={
          iconOnly
            ? "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] cursor-pointer"
            : "pp-btn pp-btn--ghost"
        }
      >
        <Share2 className="h-4 w-4" />
        {!iconOnly && <span>Share</span>}
      </button>

      {/* Phones: the menu is a bottom sheet, so it can never run off the screen edge. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="share-backdrop"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="sm:hidden fixed inset-0 z-[60] bg-[rgba(14,35,43,0.35)] backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: openUp ? -8 : 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUp ? -6 : 6, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: EASE }}
            className={cn(
              "fixed inset-x-3 bottom-3 z-[61] rounded-[22px] pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:pb-2 sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:z-40 sm:w-[300px] sm:rounded-[18px] border border-[var(--color-line)] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(14,35,43,0.35)]",
              openUp ? "sm:bottom-full sm:mb-3 sm:origin-bottom-right" : "sm:top-full sm:mt-3 sm:origin-top-right"
            )}
          >
            <p className="px-3 pb-2 pt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Share this stay
            </p>
            <div className="grid grid-cols-2 gap-0.5">
              {TARGETS.map((t) => {
                const Icon = t.icon;
                return (
                  <a
                    key={t.label}
                    role="menuitem"
                    href={t.href(url(), shareText)}
                    target={t.label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-sans text-[13.5px] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-sand)]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-ink-soft)]" />
                    {t.label}
                  </a>
                );
              })}
              {canNative && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={nativeShare}
                  className="flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left font-sans text-[13.5px] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-sand)] cursor-pointer"
                >
                  <MoreHorizontal className="h-4 w-4 shrink-0 text-[var(--color-ink-soft)]" />
                  More
                </button>
              )}
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={copy}
              aria-live="polite"
              className="mt-1.5 flex w-full items-center justify-between gap-3 rounded-[12px] border-t border-[var(--color-line)] px-3 pb-2 pt-3 font-sans text-[13.5px] text-[var(--color-ink)] cursor-pointer"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-[var(--color-papaya)]" />
                ) : (
                  <Link2 className="h-4 w-4 shrink-0 text-[var(--color-ink-soft)]" />
                )}
                {copied ? "Link copied" : "Copy link"}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
