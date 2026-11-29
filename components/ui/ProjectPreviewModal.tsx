"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  X,
  Loader2,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface ProjectPreviewModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

function ProjectIframeViewport({
  projectUrl,
  title,
}: {
  projectUrl: string;
  title: string;
}) {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#18181A]/95 gap-3">
          <Loader2 size={32} className="text-accent animate-spin" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#C0C0C0]">
            ESTABLISHING SECURE CONNECTION...
          </span>
          <div className="w-48 h-1 bg-[#2A2A2A] rounded-full overflow-hidden">
            <div className="h-full bg-accent animate-pulse w-3/4" />
          </div>
        </div>
      )}

      <iframe
        src={projectUrl}
        title={title}
        onLoad={() => setLoading(false)}
        className="w-full h-full border-0 bg-white"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
      />
    </>
  );
}

export default function ProjectPreviewModal({
  project,
  isOpen,
  onClose,
}: ProjectPreviewModalProps) {
  const isGithub = project?.href?.includes("github.com");
  const hasLivePreview =
    !isGithub &&
    Boolean(project?.liveUrl || (project?.href && !project.href.includes("github.com")));

  const isImplementation = project?.section === "IMPLEMENTATION";
  const [activeTab, setActiveTab] = useState<"preview" | "details">("details");

  useEffect(() => {
    if (project) {
      setActiveTab(hasLivePreview ? "preview" : "details");
    }
  }, [project, hasLivePreview]);

  // Close on Escape key and handle scroll locking
  useEffect(() => {
    if (!isOpen) return;

    window.__lenis?.stop();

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

  if (!project) return null;

  const projectUrl = project.liveUrl || project.href || "";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 select-none"
        >
          {/* Dynamic Ambient Background Mesh */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              background:
                "radial-gradient(circle at 50% 30%, rgba(225,6,0,0.18) 0%, rgba(192,192,192,0.12) 45%, rgba(24,24,26,0.96) 80%)",
            }}
            className="fixed inset-0 backdrop-blur-xl bg-[#18181A]/90"
          />

          {/* Modal Container */}
          <motion.div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full max-w-7xl h-[92vh] sm:h-[90vh] flex flex-col bg-[#1E1E20] border ${
              isImplementation ? "border-[#E10600]/60" : "border-[#C0C0C0]/50"
            } shadow-[0_0_50px_rgba(225,6,0,0.2)] overflow-hidden`}
          >
            {/* Top Bar / Inspector Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 sm:px-6 py-3 bg-[#18181A] border-b border-neutral-800">
              {/* Left Info: Status, Title, Category */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
                <div className="flex items-center gap-2 overflow-hidden flex-shrink-0">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      isImplementation ? "bg-[#E10600]" : "bg-[#C0C0C0]"
                    } animate-pulse flex-shrink-0`}
                  />
                  <span className="font-mono text-[10px] sm:text-xs font-black uppercase tracking-wider text-neutral-100 truncate">
                    {project.title}
                  </span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 font-bold ${
                      isImplementation
                        ? "bg-[#E10600] text-white"
                        : "bg-[#C0C0C0] text-black"
                    }`}
                  >
                    {isImplementation ? "IMPLEMENTATION" : "IDEA"}
                  </span>
                </div>

                {/* Perspective Switcher (only shown when live preview exists) */}
                {hasLivePreview && (
                  <div className="flex items-center bg-[#2A2A2A] border border-neutral-700 p-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("preview")}
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
                        activeTab === "preview"
                          ? "bg-[#E10600] text-white"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      LIVE PREVIEW
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("details")}
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
                        activeTab === "details"
                          ? "bg-[#E10600] text-white"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      TECHNICAL DETAILS
                    </button>
                  </div>
                )}
              </div>

              {/* Right Actions: Open Website & Close Button */}
              <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                {projectUrl && (
                  <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono font-bold text-[10px] sm:text-xs tracking-wider uppercase px-3 sm:px-4 py-1.5 bg-[#2A2A2A] hover:bg-neutral-800 text-white border border-neutral-700 hover:border-[#C0C0C0] transition-all cursor-pointer"
                  >
                    <span>{isGithub ? "GITHUB REPO" : "OPEN SITE"}</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 font-mono font-black text-[10px] sm:text-xs tracking-wider uppercase px-3.5 sm:px-4 py-1.5 bg-[#E10600] text-white hover:bg-[#E10600]/90 transition-all cursor-pointer shadow-sm"
                >
                  <X size={13} strokeWidth={3} />
                  <span>CLOSE [ESC]</span>
                </button>
              </div>
            </div>

            {/* Viewport Body */}
            <div className="relative flex-1 w-full h-full bg-[#18181A] overflow-hidden flex flex-col">
              {activeTab === "preview" && hasLivePreview ? (
                <ProjectIframeViewport
                  key={projectUrl}
                  projectUrl={projectUrl}
                  title={project.title}
                />
              ) : isImplementation ? (
                /* The Implementation Viewport */
                <div
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  className="relative w-full h-full flex flex-col items-center justify-start p-6 sm:p-12 text-left bg-gradient-to-b from-[#1E1E20] via-[#242426] to-[#18181A] overflow-y-auto overscroll-contain"
                >
                  <div className="max-w-3xl w-full mx-auto space-y-6">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 bg-[#E10600] text-white font-black">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-[#C0C0C0] uppercase tracking-widest">
                        SECTION: IMPLEMENTATION FOCUSED
                      </span>
                    </div>

                    <h2 className="font-sans font-black text-2xl sm:text-4xl text-white tracking-tight uppercase">
                      {project.title}
                    </h2>

                    <div className="p-4 bg-[#2A2A2A]/80 border border-neutral-700 border-l-4 border-l-[#E10600] text-neutral-200 font-mono text-xs sm:text-sm leading-relaxed">
                      <span className="font-mono text-[10px] font-bold text-[#E10600] uppercase tracking-widest block mb-1">
                        SYSTEM ARCHITECTURE:
                      </span>
                      {project.implementation?.architecture || project.description}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-mono text-xs font-black text-white uppercase tracking-widest">
                        SYSTEM DESIGN HIGHLIGHTS:
                      </h3>
                      <div className="space-y-2 bg-[#2A2A2A]/50 p-4 border border-neutral-700">
                        {project.implementation?.systemDesignHighlights?.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                            <span className="text-[#E10600] font-mono text-xs mt-0.5">•</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-mono text-xs font-black text-white uppercase tracking-widest">
                        RELIABILITY & SCALABILITY METRICS:
                      </h3>
                      <p className="font-mono text-xs text-neutral-300 leading-relaxed bg-[#2A2A2A]/50 p-4 border border-neutral-700">
                        {project.implementation?.reliabilityScalability}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="pt-2">
                      <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest block mb-2">
                        TECHNOLOGIES & PROTOCOLS:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] text-neutral-300 bg-[#2A2A2A] border border-neutral-700 px-2.5 py-1 uppercase tracking-wide"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* The Idea Viewport */
                <div
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  className="relative w-full h-full flex flex-col items-center justify-start p-6 sm:p-12 text-left bg-gradient-to-b from-[#1E1E20] via-[#242426] to-[#18181A] overflow-y-auto overscroll-contain"
                >
                  <div className="max-w-3xl w-full mx-auto space-y-6">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 bg-[#C0C0C0] text-black font-black">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-[#C0C0C0] uppercase tracking-widest">
                        SECTION: PRODUCT CONCEPTS & IDEAS
                      </span>
                    </div>

                    <h2 className="font-sans font-black text-2xl sm:text-4xl text-white tracking-tight uppercase">
                      {project.title}
                    </h2>

                    <div className="p-4 bg-[#2A2A2A]/80 border border-neutral-700 border-l-4 border-l-[#C0C0C0] text-neutral-200 font-sans text-sm sm:text-base leading-relaxed">
                      <span className="font-mono text-[10px] font-bold text-[#C0C0C0] uppercase tracking-widest block mb-1">
                        EXECUTIVE SUMMARY:
                      </span>
                      {project.idea?.pitch || project.description}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-mono text-xs font-black text-white uppercase tracking-widest">
                        WHY THIS PROJECT WAS MADE:
                      </h3>
                      <p className="font-sans text-sm text-neutral-300 leading-relaxed bg-[#2A2A2A]/50 p-4 border border-neutral-700">
                        {project.idea?.whyItWasMade || project.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-mono text-xs font-black text-white uppercase tracking-widest">
                        CONCRETE PROBLEM SOLVED:
                      </h3>
                      <p className="font-sans text-sm text-neutral-300 leading-relaxed bg-[#2A2A2A]/50 p-4 border border-neutral-700">
                        {project.idea?.problemSolved || "Provides high-reliability engineering to replace brittle legacy workflows."}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="pt-2">
                      <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest block mb-2">
                        STACK & ECOSYSTEM:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] text-neutral-300 bg-[#2A2A2A] border border-neutral-700 px-2.5 py-1 uppercase tracking-wide"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Notice Watermark */}
              <div className="absolute bottom-3 right-4 z-20 pointer-events-none">
                <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 bg-black/85 px-2.5 py-1 border border-neutral-800 backdrop-blur-md">
                  {activeTab === "preview" ? "INTERACTIVE SANDBOX" : isImplementation ? "PERSPECTIVE: IMPLEMENTATION" : "PERSPECTIVE: IDEA"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
