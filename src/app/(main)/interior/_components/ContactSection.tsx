"use client";

import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import { isPreOptimizedMedia } from "@/lib/media-url";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { SERVICE_EVENT } from "@/lib/interiorText";

const inputBase = "pp-input";

const labelBase = "pp-label";

const SCALES = ["Single room", "Full home", "Villa / Estate", "Commercial"];
const TIMELINES = ["Within 3 months", "3–6 months", "6+ months", "Flexible"];

/** One-tap choices (radio buttons styled as chips). */
function Chips({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={labelBase}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span className="flex min-h-11 items-center rounded-full border border-[var(--color-line)] bg-white px-4 font-sans text-[14px] text-[var(--color-ink-soft)] transition-colors duration-300 hover:border-[var(--color-ink)]/40 peer-checked:border-[var(--color-ink)] peer-checked:bg-[var(--color-ink)] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-papaya)]">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactSection({ c, services, details }: { c: Record<string, string>; services: string[]; details: Record<string, string> }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const photo = c.image || "/images/garden-nook.png";
  const direct = [
    details.phone && { Icon: Phone, label: details.phone, href: `tel:${details.phone.replace(/[^+\d]/g, "")}` },
    details.email && { Icon: Mail, label: details.email, href: `mailto:${details.email}` },
  ].filter((d) => !!d);
  const [service, setService] = useState("");

  // Tapping a service above the form selects it here.
  useEffect(() => {
    const onPick = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      setStatus((s) => (s === "success" ? "idle" : s));
    };
    window.addEventListener(SERVICE_EVENT, onPick);
    return () => window.removeEventListener(SERVICE_EVENT, onPick);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const website = String(fd.get("website") || "");
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    delete data.website;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "interior", website, data }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      form.reset();
      setService("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="enquire" className="bg-white pp-section">
      <div className="pp-container">
        <Reveal y={36} duration={1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] sm:rounded-[36px] bg-[var(--color-sand)] p-2.5 sm:p-4">
            <div className="relative isolate overflow-hidden lg:col-span-5 flex min-h-[320px] flex-col justify-between gap-8 lg:gap-16 rounded-[20px] sm:rounded-[24px] bg-[var(--color-ink)] p-6 sm:p-10 xl:p-12">
              <Image
                src={photo}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                unoptimized={isPreOptimizedMedia(photo)}
                className="-z-20 object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(14,35,43,0.85)] via-[rgba(14,35,43,0.35)] to-[rgba(14,35,43,0.92)]"
              />
              <div>
                <MaskedHeading text={c.heading || "*Contact*"} onDark className="pp-h2 !text-white !text-[clamp(2.4rem,4.4vw,4rem)]" />
                <p className="mt-4 sm:mt-6 max-w-[400px] font-sans text-[16px] lg:text-[17px] leading-relaxed text-white/80">{c.description}</p>
              </div>
              <div>
                {c.tagline && <p className="font-display italic text-[20px] lg:text-[24px] leading-snug text-[#F2C3AE]">{c.tagline}</p>}
                {direct.length > 0 && (
                  <ul className="mt-4 lg:mt-6 border-t border-white/20 pt-2 lg:pt-4">
                    {direct.map(({ Icon, label, href }) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="inline-flex min-h-11 max-w-full items-center gap-3 font-sans text-[15px] text-white/90 transition-colors duration-300 hover:text-[#F2C3AE]"
                        >
                          <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                          <span className="min-w-0 break-words">{label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 p-3.5 pt-7 pb-4 sm:p-8 xl:p-12">
              {status === "success" ? (
                <div role="status" className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-blush)] text-[var(--color-papaya)]">
                    <Check className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <p className="pp-h3 mt-6">Thank you</p>
                  <p className="pp-lead mt-2">We&apos;ll be in touch.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="pp-link mt-8">
                    Send another enquiry
                  </button>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Row 1 — Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ic-name" className={labelBase}>Name</label>
                    <input type="text" id="ic-name" name="name" required className={inputBase} />
                  </div>
                  <div>
                    <label htmlFor="ic-email" className={labelBase}>Email</label>
                    <input type="email" id="ic-email" name="email" required className={inputBase} />
                  </div>
                </div>

                {/* Row 2 — Phone + Project Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ic-phone" className={labelBase}>Phone</label>
                    <input type="tel" id="ic-phone" name="phone" className={inputBase} />
                  </div>
                  <div>
                    <label htmlFor="ic-location" className={labelBase}>Project Location</label>
                    <input type="text" id="ic-location" name="location" className={inputBase} />
                  </div>
                </div>

                {/* Row 3 — Service Required */}
                <div>
                  <label htmlFor="ic-service" className={labelBase}>Service Required</label>
                    <div className="relative">
                    <select
                      id="ic-service" name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="" disabled>Select service...</option>
                      {services.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none" />
                  </div>
                </div>

                {/* Row 4 — Scale + Timeline */}
                <Chips legend="Project Scale" name="scale" options={SCALES} />
                <Chips legend="Timeline" name="timeline" options={TIMELINES} />

                {/* Row 5 — Project Details */}
                <div>
                  <label htmlFor="ic-details" className={labelBase}>Project Details</label>
                    <textarea
                    id="ic-details" name="details"
                    rows={4}
                    className={inputBase}
                  />
                </div>

                {/* Honeypot — hidden from real users */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* Submit */}
                <div className="flex flex-col gap-3">
                  <p className="font-sans text-[14px] text-red-600 empty:hidden" aria-live="polite">
                    {status === "error" ? "Something went wrong. Please try again." : null}
                  </p>
                  <button type="submit" disabled={status === "submitting"} className="pp-btn pp-btn--dark w-full disabled:opacity-70">
                    {status === "submitting" ? "Sending..." : "Send enquiry"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
