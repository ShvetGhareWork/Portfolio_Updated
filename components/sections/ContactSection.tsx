"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSendError(false);

    try {
      const formData = new FormData();
      formData.append("access_key", "ab7eba12-b1e6-4cd9-afc9-23141d1acde8");
      formData.append("name", formState.name);
      formData.append("email", formState.email);
      formData.append("message", formState.message);
      formData.append("subject", `New Portfolio Contact: ${formState.name}`);
      formData.append("from_name", "Portfolio Contact Form");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        setFormState({ name: "", email: "", message: "" });
      } else {
        setSendError(true);
      }
    } catch {
      setSendError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Contact: Deep Forest Ink Color-Blocked Section */}
      <section id="contact" className="bg-forest-ink text-on-forest-ink px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            <span className="font-mono text-xs text-forest-muted">06 / Correspondence</span>
            <h2 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.06] tracking-[-1px] sm:tracking-[-1.2px] text-on-forest-ink font-normal">
              Let’s <em className="italic text-butter-yellow">talk</em>
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[25px] sm:leading-[27px] text-forest-muted max-w-md">
              Open to backend engineering internships and full-time backend roles.
            </p>
            <div className="flex flex-col gap-2.5 font-mono text-sm text-on-forest-ink pt-2">
              <a
                href="mailto:ghareshvet2006@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-butter-yellow w-fit transition-colors duration-[180ms]"
              >
                <span>ghareshvet2006@gmail.com</span>
                <ArrowUpRight size={14} className="text-forest-muted" aria-hidden="true" />
              </a>
              <a
                href="tel:+917249832504"
                className="hover:text-butter-yellow w-fit transition-colors duration-[180ms]"
              >
                +91 7249832504
              </a>
              <a
                href="https://www.linkedin.com/in/shvetghare1234"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-butter-yellow w-fit transition-colors duration-[180ms]"
              >
                <span>linkedin.com/in/shvetghare1234</span>
                <ArrowUpRight size={14} className="text-forest-muted" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/ShvetGhareWork"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-butter-yellow w-fit transition-colors duration-[180ms]"
              >
                <span>github.com/ShvetGhareWork</span>
                <ArrowUpRight size={14} className="text-forest-muted" aria-hidden="true" />
              </a>
              <a
                href="https://shvet.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-butter-yellow w-fit transition-colors duration-[180ms]"
              >
                <span>shvet.vercel.app</span>
                <ArrowUpRight size={14} className="text-forest-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="bg-soft-card text-warm-charcoal border border-warm-border rounded-[22px] sm:rounded-[28px] p-5 sm:p-7 lg:p-9 flex flex-col gap-5 sm:gap-6 shadow-[0_20px_48px_-16px_rgba(31,42,36,0.35)]"
            >
              {/* Editorial Stationery Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-warm-border">
                <div>
                  <h3 className="font-display text-[28px] leading-[34px] text-warm-charcoal font-normal">
                    Send a <em className="italic text-terracotta">direct</em> note
                  </h3>
                  <p className="font-mono text-xs text-muted-taupe mt-1">
                    Delivered straight to ghareshvet2006@gmail.com
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-butter-yellow text-on-butter-yellow font-mono text-xs">
                  Usually replies within 24h
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-2 text-[14px] font-medium text-warm-charcoal">
                  <span>Name</span>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    className="rounded-[16px] border border-warm-border bg-warm-cream px-4 py-3 text-[15px] text-warm-charcoal placeholder:text-muted-taupe/70 transition-colors duration-[180ms] focus:border-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/25"
                  />
                </label>
                <label className="flex flex-col gap-2 text-[14px] font-medium text-warm-charcoal">
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="rounded-[16px] border border-warm-border bg-warm-cream px-4 py-3 text-[15px] text-warm-charcoal placeholder:text-muted-taupe/70 transition-colors duration-[180ms] focus:border-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/25"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-[14px] font-medium text-warm-charcoal">
                <span>Message</span>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about the role, team, or backend problem you are solving..."
                  className="rounded-[16px] border border-warm-border bg-warm-cream px-4 py-3 text-[15px] text-warm-charcoal placeholder:text-muted-taupe/70 transition-colors duration-[180ms] focus:border-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/25 resize-none"
                />
              </label>

              <div className="pt-2 border-t border-warm-border flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-terracotta text-on-terracotta font-medium text-[15px] hover:bg-terracotta-hover transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] w-fit cursor-pointer disabled:opacity-60"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>{isSubmitting ? "Sending..." : "Send note"}</span>
                </button>

                {submitted && (
                  <p className="font-mono text-xs text-warm-charcoal">
                    Thanks for reaching out — Shvet will reply shortly.
                  </p>
                )}
                {sendError && (
                  <p className="font-mono text-xs text-terracotta-hover">
                    Could not send message. Please email ghareshvet2006@gmail.com directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-forest-surface text-forest-muted px-5 sm:px-8 lg:px-12 py-8 border-t border-forest-border">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px]">
          <span>Shvet Ghare </span>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <a
              href="https://github.com/ShvetGhareWork"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-forest-ink transition-colors duration-[180ms]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shvetghare1234"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-forest-ink transition-colors duration-[180ms]"
            >
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/notshvet-exe"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-forest-ink transition-colors duration-[180ms]"
            >
              LeetCode
            </a>
            <a
              href="https://codeforces.com/profile/notshvet.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-on-forest-ink transition-colors duration-[180ms]"
            >
              Codeforces
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
