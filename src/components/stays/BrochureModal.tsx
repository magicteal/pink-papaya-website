"use client";

import { useState } from "react";
import { X, FileText, Download, Check, Loader2 } from "lucide-react";

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  stayId: string;
  title: string;
  location?: string;
  brochureUrl?: string;
}

export default function BrochureModal({
  isOpen,
  onClose,
  stayId,
  title,
  location,
  brochureUrl,
}: BrochureModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const resolvedDownloadUrl = brochureUrl && brochureUrl.trim() !== ""
    ? brochureUrl
    : `/api/stays/${stayId}/brochure`;

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = resolvedDownloadUrl;
    link.download = `${title.replace(/[^a-zA-Z0-9\s-]/g, "")}-Brochure.pdf`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "brochure",
          website,
          data: {
            name,
            email,
            phone,
            stayId,
            stayTitle: title,
            location: location || "",
            brochureUrl: brochureUrl || "",
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to process request. Please try again.");
      }

      setSubmitted(true);
      // Automatically initiate download
      triggerDownload();
    } catch (err: any) {
      setError(err?.message || "Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100002] flex items-center justify-center p-4 bg-[var(--color-ink-deep)]/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop overlay click */}
      <div className="fixed inset-0" onClick={handleResetAndClose} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-lg rounded-[28px] bg-white shadow-[0_40px_100px_-30px_rgba(14,35,43,0.55)] p-6 sm:p-8 md:p-10 z-10 animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 font-sans max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Close button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[var(--color-sand)] hover:bg-[var(--color-ink)] hover:text-white text-[var(--color-ink)] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          /* Success Screen */
          <div className="text-center py-4 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[var(--color-sand)] text-[var(--color-papaya)] flex items-center justify-center mx-auto border border-[var(--color-papaya)]/20">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <p className="text-[13px] text-[var(--color-papaya)] font-medium mb-1">Download Started</p>
              <h3 className="font-display font-normal text-2xl sm:text-3xl text-[var(--color-ink)] mb-2">
                Thank you, {name}!
              </h3>
              <p className="text-sm text-[var(--color-ink)]/70 max-w-sm mx-auto leading-relaxed">
                Your brochure for <strong className="text-[var(--color-ink)]">{title}</strong> is downloading now. Our concierge team has also received your request.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button type="button" onClick={triggerDownload} className="pp-btn pp-btn--ghost">
                <Download className="w-4 h-4" />
                Download Again
              </button>
              <button type="button" onClick={handleResetAndClose} className="pp-btn pp-btn--dark">
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form Screen */
          <div>
            <span className="mb-5 flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-blush)]/60 text-[var(--color-papaya)]">
              <FileText className="w-5 h-5" strokeWidth={1.6} />
            </span>

            <h2 className="font-display font-normal text-[28px] sm:text-[34px] text-[var(--color-ink)] leading-tight mb-2 pr-10">
              Download Brochure
            </h2>
            <p className="text-[14.5px] text-[var(--color-ink-soft)] mb-6 leading-relaxed">
              Please enter your details to receive the curated digital brochure and floor plans for <strong className="text-[var(--color-ink)]">{title}</strong>.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="pp-label">
                  Full Name <span className="text-[var(--color-papaya)]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pp-input"
                />
              </div>

              <div>
                <label className="pp-label">
                  Email Address <span className="text-[var(--color-papaya)]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. maya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pp-input"
                />
              </div>

              <div>
                <label className="pp-label">
                  Phone / WhatsApp <span className="text-[var(--color-papaya)]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pp-input"
                />
              </div>

              {/* Honeypot field (hidden from humans) */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="pt-2">
                <button type="submit" disabled={submitting} className="pp-btn pp-btn--dark w-full justify-center disabled:opacity-70">
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[var(--color-papaya)]" />
                      <span>Preparing Download...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 " />
                      <span>Download Brochure</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[12px] text-center text-[var(--color-muted)]">
                We respect your privacy. No unsolicited emails or spam.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
