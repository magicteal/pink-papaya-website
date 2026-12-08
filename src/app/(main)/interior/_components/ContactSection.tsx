"use client";

import { useState, FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import { ChevronDown } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/SectionHeading";

const inputBase = "pp-input";

const labelBase = "pp-label";

export default function ContactSection({ c }: { c: Record<string, string> }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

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
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="bg-white pp-section">
      <div className="pp-container">

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start">

          {/* Left */}
          <Reveal>
            <div className="flex flex-col justify-between h-full lg:min-h-[540px] lg:sticky lg:top-28">
              <div>
                <MaskedHeading text={c.heading || "*Contact*"} className="pp-h2 text-[var(--color-ink)] mb-6" />
                <p className="pp-lead max-w-[360px]">{c.description}</p>
              </div>
              <p className="font-display italic text-[20px] text-[var(--color-papaya)] mt-10 lg:mt-16">
                {c.tagline}
              </p>
            </div>
          </Reveal>

          {/* Right — form box */}
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-[var(--color-sand)] p-6 sm:p-10 md:p-12">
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

                {/* Row 3 — Project Scale + Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ic-scale" className={labelBase}>Project Scale</label>
                    <div className="relative">
                      <select
                        id="ic-scale" name="scale"
                        defaultValue=""
                        className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                      >
                        <option value="" disabled>Select scale...</option>
                        <option value="single-room">Single Room</option>
                        <option value="full-home">Full Home</option>
                        <option value="villa">Villa / Estate</option>
                        <option value="commercial">Commercial</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ic-timeline" className={labelBase}>Timeline</label>
                    <input type="text" id="ic-timeline" name="timeline" placeholder="e.g. 3–6 months" className={inputBase} />
                  </div>
                </div>

                {/* Row 4 — Service Required */}
                <div>
                  <label htmlFor="ic-service" className={labelBase}>Service Required</label>
                    <div className="relative">
                    <select
                      id="ic-service" name="service"
                      defaultValue=""
                      className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="" disabled>Select service...</option>
                      <option value="complete">Complete Project Realisation</option>
                      <option value="furnishing">Furnishing & Spatial Composition</option>
                      <option value="oversight">Off-Site Project Oversight</option>
                      <option value="remote">Remote Design Framework</option>
                      <option value="advisory">Private Design Advisory</option>
                      <option value="styling">Final Styling & Calibration</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none" />
                  </div>
                </div>

                {/* Row 5 — Project Details */}
                <div>
                  <label htmlFor="ic-details" className={labelBase}>Project Details</label>
                    <textarea
                    id="ic-details" name="details"
                    rows={5}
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
                <div className="flex items-center justify-between gap-4">
                  <p className="font-sans text-[13px]" aria-live="polite">
                    {status === "success" && (
                      <span className="text-[var(--color-ink)]">Thank you — we&apos;ll be in touch.</span>
                    )}
                    {status === "error" && (
                      <span className="text-red-600">Something went wrong. Please try again.</span>
                    )}
                  </p>
                  <button type="submit" disabled={status === "submitting"} className="pp-btn pp-btn--dark shrink-0 disabled:opacity-70">
                    {status === "submitting" ? "Sending..." : status === "success" ? "Sent" : "Submit"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
