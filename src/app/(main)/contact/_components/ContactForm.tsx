"use client";

import { useState, FormEvent } from "react";

const inputClass = "pp-input";
const labelClass = "pp-label";

export default function ContactForm() {
  const [data, setData] = useState({ name: "", phone: "", email: "", message: "" });
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "contact", website, data }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setData({ name: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="font-display text-[28px] sm:text-[32px] leading-tight text-[var(--color-ink)] !mb-6">Send a <em className="italic text-[var(--color-papaya)]">message</em></h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input id="name" name="name" type="text" placeholder="Jane Doe" required
            value={data.name} onChange={onChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone Number</label>
          <input id="phone" name="phone" type="tel" placeholder="+91 90000 00000"
            value={data.phone} onChange={onChange} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input id="email" name="email" type="email" placeholder="jane@example.com" required
          value={data.email} onChange={onChange} className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" name="message" rows={4} required
          placeholder="How can we make your stay exceptional?"
          value={data.message} onChange={onChange}
          className={inputClass} />
      </div>

      {/* Honeypot — hidden from real users */}
      <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" className="pp-btn pp-btn--dark w-full justify-center !mt-8 disabled:opacity-70" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
      </button>

      {status === "success" && (
        <p className="text-center text-sm text-[var(--color-ink)]" role="status">
          Thank you! We&apos;ll get back to you shortly.
        </p>
      )}
      {status === "error" && (
        <p className="text-center text-sm text-red-600">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
