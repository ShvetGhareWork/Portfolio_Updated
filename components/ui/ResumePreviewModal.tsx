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
  const [viewMode, setViewMode] = useState<"pdf" | "summary">("pdf");

  useEffect(() => {
    if (!isOpen) return;

    window.__lenis?.stop();
    setLoading(true);
    setViewMode("pdf");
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-forest-ink/70 backdrop-blur-sm"
          />

          {/* Architectural Modal Frame */}
          <motion.div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl h-[92dvh] sm:h-[90vh] flex flex-col rounded-[14px] bg-warm-cream text-warm-charcoal border border-warm-border shadow-[0_32px_72px_-18px_rgba(23,19,15,0.38)] overflow-hidden"
          >
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-soft-card border-b border-warm-border">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-[9px] border border-warm-border bg-terracotta-tint text-terracotta flex items-center justify-center shrink-0">
                  <FileText size={16} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display text-2xl leading-none text-warm-charcoal truncate">
                    Shvet Ghare <em className="italic text-terracotta">Resume</em>
                  </span>
                  <span className="font-mono text-[11px] text-muted-taupe truncate mt-1">
                    Shvet_Resume.pdf · Updated 2026
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto shrink-0">
                {/* Desktop PDF / Summary Toggle */}
                <div className="hidden md:inline-flex rounded-[9px] border border-warm-border bg-warm-cream p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className={`px-3 py-1 rounded-[7px] font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      viewMode === "pdf"
                        ? "bg-forest-ink text-on-forest-ink"
                        : "text-muted-taupe hover:text-warm-charcoal"
                    }`}
                  >
                    PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("summary")}
                    className={`px-3 py-1 rounded-[7px] font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      viewMode === "summary"
                        ? "bg-forest-ink text-on-forest-ink"
                        : "text-muted-taupe hover:text-warm-charcoal"
                    }`}
                  >
                    Summary
                  </button>
                </div>

                <a
                  href="/Shvet_Resume.pdf"
                  download="Shvet_Ghare_Resume.pdf"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[9px] bg-terracotta text-on-terracotta font-mono text-[11px] uppercase tracking-[0.08em] hover:bg-terracotta-hover transition-colors duration-[180ms]"
                >
                  <Download size={13} strokeWidth={2} />
                  <span>Download</span>
                </a>

                <a
                  href="/Shvet_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] border border-warm-border bg-warm-cream text-warm-charcoal hover:border-terracotta hover:text-terracotta font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-[180ms]"
                >
                  <ExternalLink size={13} strokeWidth={1.75} />
                  <span className="hidden sm:inline">Open tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center border border-warm-border bg-warm-cream text-muted-taupe hover:border-warm-charcoal hover:text-warm-charcoal transition-colors duration-[180ms] cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative flex-1 w-full bg-warm-cream overflow-hidden flex flex-col">
              {/* Editorial Summary View (always on mobile, toggleable on desktop) */}
              <div
                className={`${
                  viewMode === "summary" ? "flex" : "md:hidden flex"
                } flex-1 overflow-y-auto px-5 sm:px-10 py-6 sm:py-8 select-text bg-soft-card text-warm-charcoal`}
              >
                <div className="max-w-3xl mx-auto w-full space-y-6">
                  <div className="border-b border-warm-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <h2 className="font-display text-3xl sm:text-4xl text-warm-charcoal">
                        Shvet Ghare
                      </h2>
                      <p className="font-mono text-xs text-muted-taupe mt-1">
                        Backend &amp; Distributed Systems Engineer · Mumbai, India
                      </p>
                    </div>
                    <p className="font-mono text-[11px] text-muted-taupe">
                      ghareshvet2006@gmail.com · +91 7249832504
                    </p>
                  </div>

                  <section className="space-y-3">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-charcoal">
                      Experience
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="font-semibold text-sm">
                            Distributed Systems &amp; Software Engineering Research Intern — Redkross Research Foundation
                          </p>
                          <span className="font-mono text-[11px] text-muted-taupe shrink-0">
                            Dec 2026 – Jun 2027
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-warm-charcoal/90 mt-1">
                          Selected for a 6-month research fellowship working on live distributed systems and software engineering projects.
                        </p>
                      </div>

                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="font-semibold text-sm">
                            Project Lead &amp; Full-Stack Developer — EduAble
                          </p>
                          <span className="font-mono text-[11px] text-muted-taupe shrink-0">
                            Feb 2026
                          </span>
                        </div>
                        <ul className="mt-1 space-y-1 text-xs leading-relaxed text-warm-charcoal/90 list-disc pl-4">
                          <li>Reduced caption setup time by ~80% via an automated n8n webhook and FFmpeg SRT subtitle pipeline.</li>
                          <li>Built an accessibility-first LMS serving 100+ users; won 1st place at Code Automata ver. 2.0 among 20+ teams.</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3 pt-2 border-t border-warm-border">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-charcoal">
                      Selected Systems
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <div className="p-3.5 rounded-[10px] border border-warm-border bg-warm-cream/60">
                        <p className="font-semibold text-sm">MediCore — Self-Healing EHR</p>
                        <p className="text-warm-charcoal/90 mt-1">
                          Java 21, Spring Boot, Kafka, FastAPI Isolation Forest, k3s auto-remediation with safety gates.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-[10px] border border-warm-border bg-warm-cream/60">
                        <p className="font-semibold text-sm">Ticketizer — Booking Engine</p>
                        <p className="text-warm-charcoal/90 mt-1">
                          Redis atomic Lua seat locking, Kafka event pipeline (10k+ reqs, 0 overselling), PostgreSQL.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-[10px] border border-warm-border bg-warm-cream/60">
                        <p className="font-semibold text-sm">Atlas — Supply Chain Mesh</p>
                        <p className="text-warm-charcoal/90 mt-1">
                          5 Spring Boot microservices with SAGA pattern, Kafka HA, Zipkin tracing, Prometheus &amp; Grafana.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-[10px] border border-warm-border bg-warm-cream/60">
                        <p className="font-semibold text-sm">Sonance — Desktop Player</p>
                        <p className="text-warm-charcoal/90 mt-1">
                          Electron + Java 21 Spring Boot player with HTTP Range proxy seeking, SSE import, and SQLite.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-1.5 pt-2 border-t border-warm-border">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-charcoal">
                      Education
                    </h3>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-semibold text-sm">B.E. Computer Engineering</p>
                      <span className="font-mono text-[11px] text-muted-taupe shrink-0">
                        Aug 2023 – May 2027
                      </span>
                    </div>
                    <p className="text-xs text-warm-charcoal/90">
                      Universal College of Engineering, Mumbai · CGPA: 9.4 / 10
                    </p>
                  </section>
                </div>
              </div>

              {/* Desktop Inline PDF Frame */}
              {viewMode === "pdf" && (
                <div className="hidden md:flex relative flex-1 w-full h-full p-3 sm:p-5 bg-warm-cream">
                  {loading && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-warm-cream gap-3">
                      <Loader2 size={24} className="text-terracotta animate-spin" />
                      <span className="font-mono text-xs text-muted-taupe">
                        Loading resume preview...
                      </span>
                    </div>
                  )}

                  <div className="w-full h-full rounded-[10px] border border-warm-border bg-soft-card overflow-hidden shadow-[0_12px_32px_-12px_rgba(23,19,15,0.12)]">
                    <iframe
                      src="/Shvet_Resume.pdf#toolbar=0&navpanes=0&view=FitH"
                      title="Shvet Ghare Resume"
                      onLoad={() => setLoading(false)}
                      className="w-full h-full border-0 bg-soft-card"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-3 bg-soft-card border-t border-warm-border flex flex-wrap items-center justify-between gap-2 text-muted-taupe font-mono text-[11px]">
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
