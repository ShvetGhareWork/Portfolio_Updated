"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Loader2 } from "lucide-react";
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
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-warm-cream gap-3">
          <Loader2 size={24} className="text-terracotta animate-spin" />
          <span className="font-mono text-xs text-muted-taupe">
            Loading live deployment...
          </span>
        </div>
      )}

      <iframe
        src={projectUrl}
        title={title}
        onLoad={() => setLoading(false)}
        className="w-full h-full border-0 bg-soft-card"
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
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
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
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <span className="font-display text-2xl text-warm-charcoal truncate">
                  {project.title}
                </span>
                <span
                  className={`font-mono text-xs px-3 py-1 rounded-full ${
                    isImplementation
                      ? "bg-forest-ink text-on-forest-ink"
                      : "bg-butter-yellow text-on-butter-yellow"
                  }`}
                >
                  {isImplementation ? "Implementation" : "Idea-based"}
                </span>

                {hasLivePreview && (
                  <div className="inline-flex p-1 rounded-full bg-warm-cream border border-warm-border">
                    <button
                      type="button"
                      onClick={() => setActiveTab("preview")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-[180ms] cursor-pointer ${
                        activeTab === "preview"
                          ? "bg-terracotta text-on-terracotta"
                          : "text-muted-taupe hover:text-warm-charcoal"
                      }`}
                    >
                      Live preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("details")}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-[180ms] cursor-pointer ${
                        activeTab === "details"
                          ? "bg-terracotta text-on-terracotta"
                          : "text-muted-taupe hover:text-warm-charcoal"
                      }`}
                    >
                      Architecture
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
                {projectUrl && (
                  <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal hover:border-terracotta hover:text-terracotta transition-colors duration-[180ms]"
                  >
                    <span>{isGithub ? "GitHub repo" : "Open live site"}</span>
                    <ExternalLink size={12} strokeWidth={1.75} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project modal"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-terracotta text-on-terracotta hover:bg-terracotta-hover transition-colors duration-[180ms] cursor-pointer"
                >
                  <X size={14} strokeWidth={2} />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex-1 w-full bg-warm-cream overflow-hidden">
              {hasLivePreview && activeTab === "preview" ? (
                <ProjectIframeViewport projectUrl={projectUrl} title={project.title} />
              ) : (
                <div className="h-full w-full overflow-y-auto p-6 sm:p-10">
                  <div className="max-w-4xl mx-auto space-y-7">
                    {/* Title & Pitch */}
                    <div className="pb-6 border-b border-warm-border">
                      <div className="flex items-center gap-3 mb-2 font-mono text-xs text-muted-taupe">
                        <span className="text-warm-charcoal font-medium">
                          {project.category.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
                        </span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>
                      <h2 className="font-display text-4xl sm:text-5xl text-warm-charcoal font-normal mb-3">
                        {project.title}
                      </h2>
                      <p className="text-[16px] leading-[26px] text-muted-taupe">
                        {project.idea.pitch}
                      </p>
                    </div>

                    {/* Problem & Solution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="p-5 rounded-[20px] bg-soft-card border border-warm-border">
                        <h3 className="font-mono text-xs text-muted-taupe mb-2 font-normal">
                          Why it was built
                        </h3>
                        <p className="text-[14px] leading-[22px] text-warm-charcoal">
                          {project.idea.whyItWasMade}
                        </p>
                      </div>
                      <div className="p-5 rounded-[20px] bg-soft-card border border-warm-border">
                        <h3 className="font-mono text-xs text-muted-taupe mb-2 font-normal">
                          Problem solved
                        </h3>
                        <p className="text-[14px] leading-[22px] text-warm-charcoal">
                          {project.idea.problemSolved}
                        </p>
                      </div>
                    </div>

                    {/* Architecture Overview (Forest Ink Band) */}
                    <div className="p-6 rounded-[24px] bg-forest-ink text-on-forest-ink space-y-2.5">
                      <h3 className="font-mono text-xs text-butter-yellow font-normal">
                        System architecture
                      </h3>
                      <p className="text-[15px] leading-[24px] text-forest-muted">
                        {project.implementation.architecture}
                      </p>
                    </div>

                    {/* System Design Highlights */}
                    <div>
                      <h3 className="font-mono text-xs text-muted-taupe mb-3 font-normal">
                        System design highlights
                      </h3>
                      <ul className="border-t border-warm-border">
                        {project.implementation.systemDesignHighlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="py-3.5 border-b border-warm-border flex items-start gap-4 text-[14px] leading-[22px] text-warm-charcoal"
                          >
                            <span className="font-mono text-xs text-warm-charcoal/75 pt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Reliability & Technologies */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-1">
                      <div className="md:col-span-7 p-5 rounded-[20px] bg-soft-card border border-warm-border">
                        <h3 className="font-mono text-xs text-muted-taupe mb-2 font-normal">
                          Reliability &amp; scalability
                        </h3>
                        <p className="text-[14px] leading-[22px] text-warm-charcoal">
                          {project.implementation.reliabilityScalability}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        <h3 className="font-mono text-xs text-muted-taupe mb-3 font-normal">
                          Technologies
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-xs px-3 py-1 rounded-full bg-soft-card border border-warm-border text-warm-charcoal"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
