"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ExternalLink,
  X,
  FileText,
  Loader2,
  CheckCircle2,
} from "lucide-react";

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumePreviewModal({
  isOpen,
  onClose,
}: ResumePreviewModalProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    window.__lenis?.stop();
    setLoading(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Shvet Ghare Resume Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none"
        >
          {/* Warm Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-forest-ink/75"
          />

          {/* Modal Container */}
          <motion.div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-5xl h-[92dvh] sm:h-[90vh] flex flex-col rounded-[20px] sm:rounded-[28px] bg-warm-cream text-warm-charcoal border border-warm-border shadow-[0_24px_56px_-16px_rgba(31,42,36,0.32)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-soft-card border-b border-warm-border">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-butter-yellow text-on-butter-yellow flex items-center justify-center shrink-0">
                  <FileText size={17} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display text-2xl leading-tight text-warm-charcoal truncate">
                    Shvet Ghare — Resume
                  </span>
                  <span className="font-mono text-xs text-muted-taupe truncate">
                    Shvet_Resume.pdf · ATS-standard format
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
                <a
                  href="/Shvet_Resume.pdf"
                  download="Shvet_Ghare_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta text-on-terracotta font-medium text-xs hover:bg-terracotta-hover transition-colors duration-[180ms]"
                >
                  <Download size={14} strokeWidth={2} />
                  <span>Download PDF</span>
                </a>

                <a
                  href="/Shvet_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal hover:border-terracotta hover:text-terracotta font-medium text-xs transition-colors duration-[180ms]"
                >
                  <ExternalLink size={13} strokeWidth={1.75} />
                  <span className="hidden sm:inline">Open in new tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-warm-border bg-warm-cream text-muted-taupe hover:border-warm-charcoal hover:text-warm-charcoal transition-colors duration-[180ms] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* PDF Viewport (Desktop/Tablet) + Readable Editorial Resume (Phone) */}
            <div className="relative flex-1 w-full bg-warm-cream overflow-hidden flex flex-col">
              {/* Mobile-friendly native resume view (since mobile browsers cannot render PDFs inline) */}
              <div className="md:hidden flex-1 overflow-y-auto px-5 py-6 space-y-6 select-text bg-soft-card text-warm-charcoal">
                <div className="border-b border-warm-border pb-4">
                  <h2 className="font-display text-3xl text-warm-charcoal">Shvet Ghare</h2>
                  <p className="font-mono text-xs text-muted-taupe mt-1">
                    Backend &amp; Distributed Systems Engineer · Mumbai, India
                  </p>
                  <p className="font-mono text-[11px] text-muted-taupe mt-1.5">
                    ghareshvet2006@gmail.com · +91 7249832504
                  </p>
                </div>

                <section className="space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta">
                    Experience
                  </h3>
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-semibold text-sm">Project Lead &amp; Full-Stack Developer — EduAble</p>
                      <span className="font-mono text-[11px] text-muted-taupe shrink-0">Feb 2026</span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-warm-charcoal/90 list-disc pl-4">
                      <li>Reduced caption setup time by ~80% via an automated n8n webhook and FFmpeg SRT subtitle pipeline.</li>
                      <li>Built an accessibility-first LMS serving 100+ users across visual, hearing, and cognitive categories.</li>
                      <li>Won 1st place at Code Automata ver. 2.0 (CSMIT Panvel) among 20+ teams.</li>
                    </ul>
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta">
                    Projects
                  </h3>
                  <div className="space-y-3 text-xs leading-relaxed">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-sm">Ticketizer — Booking Engine</p>
                        <span className="font-mono text-[11px] text-muted-taupe shrink-0">Jun – Oct 2026</span>
                      </div>
                      <p className="text-warm-charcoal/90 mt-0.5">
                        Redis atomic Lua seat locking, Kafka event pipeline (10k+ reqs, 0 overselling), HMAC-SHA256 webhooks, PostgreSQL.
                      </p>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-sm">Atlas — Supply Chain Microservices</p>
                        <span className="font-mono text-[11px] text-muted-taupe shrink-0">Apr – May 2026</span>
                      </div>
                      <p className="text-warm-charcoal/90 mt-0.5">
                        5 Spring Boot microservices with SAGA pattern, Kafka HA, Zipkin tracing, Prometheus/Grafana, and GitHub Actions CI/CD.
                      </p>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-sm">Sonance — Desktop Music Player</p>
                        <span className="font-mono text-[11px] text-muted-taupe shrink-0">Oct 2026</span>
                      </div>
                      <p className="text-warm-charcoal/90 mt-0.5">
                        Electron + Java 21 Spring Boot player with HTTP Range proxy seeking, yt-dlp fallback, SSE playlist import, and SQLite.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta">
                    Education
                  </h3>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold text-sm">B.E. Computer Engineering</p>
                    <span className="font-mono text-[11px] text-muted-taupe shrink-0">Aug 2023 – Present</span>
                  </div>
                  <p className="text-xs text-warm-charcoal/90">
                    Universal College of Engineering, Mumbai · SGPA: 9.39 / 10.0 (Top 5–10%)
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta">
                    Certifications &amp; Leadership
                  </h3>
                  <ul className="space-y-1 text-xs leading-relaxed text-warm-charcoal/90 list-disc pl-4">
                    <li>AWS Certified Solutions Architect – Associate &amp; AWS Cloud Practitioner Essentials</li>
                    <li>Nexthack 2.0, IITM Janakpuri, Delhi — 5th place among 500+ teams</li>
                    <li>Cultural Secretary — College Student Council, Universal College of Engineering</li>
                  </ul>
                </section>
              </div>

              {/* Desktop/Tablet inline PDF iframe */}
              <div className="hidden md:flex relative flex-1 w-full h-full flex-col">
                {loading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-warm-cream gap-3">
                    <Loader2 size={26} className="text-terracotta animate-spin" />
                    <span className="font-mono text-xs text-muted-taupe">
                      Loading resume preview...
                    </span>
                  </div>
                )}

                <iframe
                  src="/Shvet_Resume.pdf#toolbar=0"
                  title="Shvet Ghare Resume"
                  onLoad={() => setLoading(false)}
                  className="w-full h-full border-0 bg-soft-card"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-soft-card border-t border-warm-border flex flex-wrap items-center justify-between gap-2 text-muted-taupe font-mono text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-terracotta" />
                <span>Verified document · Shvet_Resume.pdf</span>
              </div>
              <span>Press Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
