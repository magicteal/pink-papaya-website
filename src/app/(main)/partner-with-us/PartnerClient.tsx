"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Star, House, UserCheck, TrendingUp, ShieldCheck, ArrowRight, Check, Loader2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import SectionHeading, { MaskedHeading } from "@/components/ui/SectionHeading";
import HostTestimonialsCarousel from "@/components/partner/HostTestimonialsCarousel";
import CtaBanner from "@/components/ui/CtaBanner";
import { bannerPhotos } from "@/lib/cms/bannerPhotos";
import FeatureList from "@/components/ui/FeatureList";

const EASE = [0.22, 1, 0.36, 1] as const;

type Section = Record<string, string>;

/** Renders "Plain *accent*" with the starred words in italic papaya. */
function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((part, i) =>
        i % 2 ? (
          <em key={i} className="italic text-[var(--color-papaya)]">
            {part}
          </em>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function PartnerClient({
  hero,
  stats,
  why,
  cta,
}: {
  hero: Section;
  stats: Section;
  why: Section;
  cta: Section;
}) {
  const statItems = [1, 2, 3, 4]
    .map((n) => ({ value: (stats[`value${n}`] ?? "").trim(), label: stats[`label${n}`] ?? "" }))
    .filter((s) => s.value)
    .map((s) => ({ ...s, hasStar: /^\d+\.\d+$/.test(s.value) }));
  const whyItems = [
    { icon: House, n: 1 },
    { icon: UserCheck, n: 2 },
    { icon: TrendingUp, n: 3 },
  ]
    .filter(({ n }) => why[`title${n}`])
    .map(({ icon, n }) => ({ icon, title: why[`title${n}`], body: why[`body${n}`] }));

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    email: "",
  });
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  // Auto-download the brochure PDF once the form is submitted successfully.
  const triggerBrochureDownload = () => {
    const a = document.createElement("a");
    a.href = "/test.pdf";
    a.download = "test.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "partner", website, data: formData }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setFormData({ name: "", location: "", email: "" });
      triggerBrochureDownload();
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fields = [
    { name: "name", label: "Full Name", type: "text", placeholder: "Elias Thorne", autoComplete: "name" },
    { name: "location", label: "Property Location", type: "text", placeholder: "Assagao, Goa", autoComplete: "off" },
    { name: "email", label: "Email Address", type: "email", placeholder: "elias@estate.com", autoComplete: "email" },
  ] as const;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-white p-2 sm:pt-[88px] md:pt-[92px] sm:px-5 lg:px-7 sm:pb-5 lg:pb-7">
        <motion.div
          initial={{ clipPath: "inset(4% 3% 4% 3% round 40px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[32px] bg-[var(--color-ink-deep)] max-sm:min-h-[calc(100svh-16px)] lg:min-h-[min(calc(100dvh-120px),720px)] flex items-center"
        >
          <div className="absolute inset-0 z-0 pp-kenburns">
            <Image
              src={hero.image}
              alt="Partner With Us Background"
              fill
              className="object-cover object-center"
              unoptimized
              priority
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(14,35,43,0.78) 0%, rgba(14,35,43,0.45) 50%, rgba(14,35,43,0.2) 100%), linear-gradient(180deg, rgba(14,35,43,0.3) 0%, rgba(14,35,43,0) 30%, rgba(14,35,43,0.45) 100%)",
            }}
          />

          <div className="relative z-20 w-full px-5 sm:px-10 lg:px-16 pt-[104px] pb-8 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <MaskedHeading
                  as="h1"
                  text={hero.title}
                  animateOnMount
                  delay={0.6}
                  onDark
                  className="pp-display !text-white max-w-3xl"
                />
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
                  className="mt-6 text-white/85 font-sans text-base md:text-lg font-light max-w-lg leading-relaxed"
                >
                  {hero.description}
                </motion.p>
              </div>

              {/* Form card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9, ease: EASE }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <div className="w-full max-w-[420px] rounded-[24px] bg-white/95 backdrop-blur-xl p-6 sm:p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]">
                  <h2 className="font-display text-[28px] leading-tight text-[var(--color-ink)]">
                    <Accent text={hero.formTitle} />
                  </h2>
                  {hero.formDescription && (
                    <p className="mt-2 font-sans text-[14px] text-[var(--color-ink-soft)]">{hero.formDescription}</p>
                  )}
                  <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                    {fields.map((f) => (
                      <div key={f.name}>
                        <label htmlFor={`partner-${f.name}`} className="pp-label">
                          {f.label}
                        </label>
                        <input
                          id={`partner-${f.name}`}
                          name={f.name}
                          type={f.type}
                          required
                          autoComplete={f.autoComplete}
                          value={formData[f.name]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          className="pp-input !h-12"
                        />
                      </div>
                    ))}
                    {/* Honeypot — hidden from real users */}
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="pp-btn pp-btn--dark w-full justify-center !mt-6 disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                        </>
                      ) : status === "success" ? (
                        <>
                          <Check className="w-4 h-4" /> Submitted!
                        </>
                      ) : (
                        <>
                          Submit Interest <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <div className="h-5 relative" aria-live="polite">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={status}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.3 }}
                          className={`absolute inset-x-0 text-center text-[12px] font-sans ${
                            status === "error"
                              ? "text-red-600"
                              : status === "success"
                              ? "text-[var(--color-ink)] font-medium"
                              : "text-[var(--color-muted)]"
                          }`}
                        >
                          {status === "success"
                            ? "Thank you! We'll be in touch soon."
                            : status === "error"
                            ? "Something went wrong. Please try again."
                            : "We'll reach out within 24 hours."}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 md:py-16">
        <div className="pp-container">
          <div
            className={`grid grid-cols-2 gap-y-10 md:divide-x md:divide-[var(--color-line)] ${
              ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"][Math.max(0, statItems.length - 1)]
            }`}
          >
            {statItems.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: EASE }}
                className="flex flex-col items-center justify-center px-2 gap-2 text-center"
              >
                <span className="inline-flex items-center justify-center gap-1.5 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-[var(--color-ink)]">
                  <CountUp value={stat.value} />
                  {stat.hasStar && (
                    <Star className="w-6 h-6 md:w-7 md:h-7 fill-[var(--color-papaya)] text-[var(--color-papaya)] shrink-0" />
                  )}
                </span>
                <span className="font-sans text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[var(--color-muted)] font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Host With Us */}
      <section className="bg-[var(--color-sand)] pp-section">
        <div className="pp-container grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <SectionHeading title={why.heading} description={why.description || undefined} />
            <FeatureList className="mt-10" items={whyItems} />
          </div>

          <div className="relative sm:pb-12">
            <motion.div
              initial={{ clipPath: "inset(10% 10% 10% 10% round 32px)", opacity: 0.4 }}
              data-pp-no-rv whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.3, ease: EASE }}
              className="relative aspect-[4/3.4] sm:aspect-[16/12] rounded-[28px] sm:rounded-[32px] overflow-hidden"
            >
              <Image
                src={why.image}
                alt="Hands-on property care and housekeeping"
                fill
                className="object-cover"
                unoptimized
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              data-pp-no-rv whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="relative z-10 -mt-12 mx-4 sm:mx-0 sm:absolute sm:mt-0 sm:bottom-0 sm:-left-6 sm:w-[320px] max-w-[calc(100%-32px)] sm:max-w-none rounded-[20px] sm:rounded-[22px] bg-[var(--color-ink)] p-5 sm:p-6 text-white shadow-[0_30px_60px_-24px_rgba(14,35,43,0.6)]"
            >
              <div className="flex items-center gap-3 sm:block">
                <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F2C3AE]">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <h4 className="sm:mt-4 font-display text-[20px] sm:text-[22px]">{why.badgeTitle}</h4>
              </div>
              <p className="mt-2.5 sm:mt-2 text-white/75 font-sans text-[14px] leading-relaxed">{why.badgeBody}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Our Hosts Say */}
      <HostTestimonialsCarousel />

      {/* Bottom CTA */}
      <CtaBanner
        title={cta.title}
        description={cta.description || undefined}
        href={cta.buttonHref || "/contact"}
        label={cta.buttonLabel || "Contact Us"}
        photos={bannerPhotos(cta.photos)}
      />
    </div>
  );
}
