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
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 select-none"
        >
          {/* Ambient Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              background:
                "radial-gradient(circle at 50% 30%, rgba(225,6,0,0.15) 0%, rgba(192,192,192,0.1) 45%, #18181A 80%)",
            }}
            className="fixed inset-0 backdrop-blur-xl bg-[#18181A]/90"
          />

          {/* Modal Container */}
          <motion.div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl h-[92vh] sm:h-[90vh] flex flex-col bg-[#1E1E20] border border-neutral-700 shadow-[0_0_50px_rgba(225,6,0,0.2)] overflow-hidden"
          >
            {/* Top Bar / Inspector Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#18181A] border-b border-neutral-800">
              {/* Left Info: Status, Document Label */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center text-accent flex-shrink-0">
                  <FileText size={16} />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse flex-shrink-0" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-white truncate">
                      DOCUMENT: SHVET_RESUME.PDF
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                    CANDIDATE: SHVET GHARE | FORMAT: ATS-STANDARD
                  </span>
                </div>
              </div>

              {/* Right Actions: Download, External, Close */}
              <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                <a
                  href="/Shvet_Resume.pdf"
                  download="Shvet_Ghare_Resume.pdf"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-accent text-white font-mono font-black text-[11px] uppercase tracking-wider hover:bg-accent/90 transition-all duration-200"
                >
                  <Download size={13} strokeWidth={2.5} />
                  <span>DOWNLOAD RESUME</span>
                </a>

                <a
                  href="/Shvet_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-200 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <ExternalLink size={12} />
                  <span className="hidden sm:inline">NEW TAB</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center bg-neutral-900 border border-neutral-800 hover:border-accent text-neutral-400 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Viewport Area */}
            <div className="relative flex-1 w-full bg-neutral-900 overflow-hidden flex flex-col">
              {loading && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 gap-3">
                  <Loader2 size={30} className="text-accent animate-spin" />
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-300">
                    LOADING DOCUMENT VIEWPORT...
                  </span>
                </div>
              )}

              <iframe
                src="/Shvet_Resume.pdf#toolbar=0"
                title="Shvet Ghare Resume"
                onLoad={() => setLoading(false)}
                className="w-full h-full border-0 bg-neutral-800"
              />
            </div>

            {/* Bottom Status Footer */}
            <div className="px-4 sm:px-6 py-2.5 bg-black border-t border-neutral-900 flex flex-wrap items-center justify-between text-neutral-500 font-mono text-[10px] uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={12} className="text-accent" />
                <span>OFFICIAL VERIFIED ASSET</span>
              </div>
              <div className="flex items-center gap-4">
                <span>PRESS ESC TO CLOSE</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
