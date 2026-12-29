"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Github, Layers, Lightbulb, Palette, Server } from "lucide-react";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";
import ProjectPreviewModal from "@/components/ui/ProjectPreviewModal";

type ViewMode = "all" | "implementation" | "idea" | "design";

const sonanceProject: Project = {
  section: "IMPLEMENTATION",
  category: "DESKTOP & BACKEND",
  title: "Sonance",
  description:
    "Keyless cinematic Windows desktop music player powered by a Java 21 Spring Boot backend with HTTP Range proxy seeking and SSE playlist import.",
  technologies: ["Java 21", "Spring Boot", "React", "TypeScript", "Electron", "SQLite"],
  year: "2026",
  image: "/projects/sonance.jpg",
  href: "https://github.com/ShvetGhareWork",
  idea: {
    pitch:
      "A desktop music player that streams audio without third-party API keys while preserving fast seeking and local library state.",
    whyItWasMade:
      "Streaming desktop players often break when external API quotas expire or lack smooth range-based seeking across variable audio sources.",
    problemSolved:
      "Provides keyless audio streaming via an HTTP Range proxy, automatic stream URL recovery with yt-dlp fallback, and persistent SQLite state.",
  },
  implementation: {
    architecture:
      "Electron desktop shell backed by a local Java 21 Spring Boot service handling HTTP Range proxying, SSE import streams, and SQLite persistence.",
    systemDesignHighlights: [
      "HTTP Range proxy enabling instant audio seeking without external API keys",
      "Automatic stream URL recovery with yt-dlp fallback",
      "Spotify and YouTube playlist import with real-time Server-Sent Events (SSE) progress",
      "Fuzzy-scoring song matcher, synced lyrics, and persistent SQLite library state",
    ],
    reliabilityScalability:
      "Resilient stream recovery and local SQLite persistence keep playback responsive across network hiccups.",
  },
};

function UniformProjectCard({
  project,
  index,
  variant,
  onSelect,
}: {
  project: Project;
  index: number;
  variant: "implementation" | "idea" | "design";
  onSelect: (project: Project) => void;
}) {
  const isImpl = variant === "implementation";
  const isDesign = variant === "design";
  const isGithub = project.href?.includes("github.com");
  const externalUrl = project.liveUrl || project.href;
  const repoUrl = project.href?.includes("github.com") && project.liveUrl ? project.href : null;
  const isSonance = project.title === "Sonance";

  return (
    <article
      className={`group h-full flex flex-col rounded-[24px] overflow-hidden border transition-[transform,border-color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 ${
        isImpl
          ? "bg-forest-surface border-forest-border hover:border-butter-yellow/60"
          : "bg-soft-card border-warm-border hover:border-terracotta/70 shadow-[0_12px_32px_-12px_rgba(43,38,34,0.08)]"
      }`}
    >
      {/* Fixed-Height Visual Header */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title}`}
        className={`relative h-44 w-full shrink-0 overflow-hidden border-b text-left cursor-pointer ${
          isImpl
            ? "bg-forest-ink border-forest-border"
            : "bg-warm-cream border-warm-border"
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className={`w-full h-full object-cover ${
              isSonance ? "object-center" : "object-top"
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 px-6 pt-8 bg-[#F7F1E8] text-[#3B2923]">
            <span className="font-display italic text-2xl tracking-tight">
              {project.title}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#3B2923] border border-[#E5DCCB]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#B87559]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#87927A]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#C49A6C]" />
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span
            className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-medium ${
              isImpl
                ? "bg-forest-ink/90 text-butter-yellow border border-forest-border"
                : "bg-butter-yellow text-on-butter-yellow"
            }`}
          >
            {project.category.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full font-mono text-[11px] ${
              isImpl
                ? "bg-forest-ink/90 text-forest-muted border border-forest-border"
                : "bg-soft-card/95 text-muted-taupe border border-warm-border"
            }`}
          >
            0{index + 1} · {project.year}
          </span>
        </div>
      </button>

      {/* Uniform Body */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        <h3
          className={`font-display text-[26px] leading-[32px] font-normal truncate ${
            isImpl ? "text-on-forest-ink" : "text-warm-charcoal"
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`text-[14px] leading-[21px] line-clamp-2 min-h-[42px] ${
            isImpl ? "text-forest-muted" : "text-muted-taupe"
          }`}
        >
          {isImpl ? project.implementation.architecture : isDesign ? project.description : project.idea.pitch}
        </p>

        {/* Single-Row Tech Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] border ${
                isImpl
                  ? "border-forest-border bg-forest-ink/50 text-on-forest-ink"
                  : "border-warm-border bg-warm-cream text-warm-charcoal"
              }`}
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span
              className={`px-2 py-0.5 font-mono text-[11px] ${
                isImpl ? "text-forest-muted" : "text-muted-taupe"
              }`}
            >
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bottom-Aligned Action Footer */}
      <div
        className={`mt-auto px-5 py-3.5 border-t flex items-center justify-between gap-3 ${
          isImpl
            ? "border-forest-border bg-forest-ink/35"
            : "border-warm-border bg-warm-cream/45"
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-[180ms] cursor-pointer ${
            isImpl
              ? "text-butter-yellow hover:text-on-forest-ink"
              : "text-warm-charcoal hover:text-terracotta"
          }`}
        >
          <Layers size={14} aria-hidden="true" />
          <span>{isImpl ? "System breakdown" : "Read details"}</span>
        </button>

        <div className="flex items-center gap-3">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-[180ms] ${
                isImpl
                  ? "text-forest-muted hover:text-butter-yellow"
                  : "text-muted-taupe hover:text-warm-charcoal"
              }`}
            >
              <Github size={13} aria-hidden="true" />
              <span>Code</span>
            </a>
          )}
          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-[180ms] ${
                isImpl
                  ? "text-on-forest-ink hover:text-butter-yellow"
                  : "text-terracotta hover:text-terracotta-hover"
              }`}
            >
              {!project.liveUrl && isGithub ? <Github size={13} aria-hidden="true" /> : null}
              <span>{!project.liveUrl && isGithub ? "Repository" : "Live demo"}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function AllProjectsView() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const implementationProjects = useMemo(
    () => [...projects.filter((p) => p.section === "IMPLEMENTATION"), sonanceProject],
    []
  );

  const ideaProjects = useMemo(
    () => projects.filter((p) => p.section === "IDEA"),
    []
  );

  const designProjects = useMemo(
    () => projects.filter((p) => p.section === "DESIGN"),
    []
  );

  const handleBackToPortfolio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      e.preventDefault();
      doc.startViewTransition(() => {
        router.push("/#projects");
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
      className="min-h-screen bg-warm-cream text-warm-charcoal"
    >
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 px-5 sm:px-8 lg:px-12 py-3.5 border-b border-warm-border bg-soft-card">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            onClick={handleBackToPortfolio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal font-medium text-[13px] sm:text-[14px] hover:border-terracotta hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <div
            role="tablist"
            aria-label="Filter project categories"
            className="inline-flex flex-wrap w-full sm:w-auto justify-between sm:justify-start p-1 rounded-full bg-warm-cream border border-warm-border"
          >
            {[
              { id: "all" as ViewMode, label: "All projects" },
              { id: "implementation" as ViewMode, label: "Implementation" },
              { id: "idea" as ViewMode, label: "Idea-based" },
              { id: "design" as ViewMode, label: "Web design" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`flex-1 sm:flex-initial px-3 sm:px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] font-medium transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer ${
                  viewMode === tab.id
                    ? "bg-terracotta text-on-terracotta"
                    : "text-muted-taupe hover:text-warm-charcoal"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Archive Intro */}
      <section className="px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-8 sm:pb-10 border-b border-warm-border">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-muted-taupe mb-2">
              Project archive · {implementationProjects.length} implementation · {ideaProjects.length} idea-based · {designProjects.length} web design
            </p>
            <h1 className="font-display text-[36px] sm:text-[52px] leading-[1.06] tracking-[-1px] text-warm-charcoal font-normal">
              Systems &amp; <em className="italic text-terracotta">product</em> archive
            </h1>
          </div>
          <p className="text-[15px] leading-[24px] text-muted-taupe max-w-md">
            Separated into distributed systems architectures, idea-driven applied AI products, and design-oriented websites.
          </p>
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
        >
          {/* SECTION 1: IMPLEMENTATION & SYSTEM DESIGN */}
          {(viewMode === "all" || viewMode === "implementation") && (
            <section className="bg-forest-ink text-on-forest-ink px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-forest-border">
              <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-forest-border">
                  <div className="flex items-start gap-3">
                    <Server size={20} className="text-butter-yellow mt-2 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-xs text-forest-muted">
                        01 / Proper system design
                      </span>
                      <h2 className="font-display text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.5px] text-on-forest-ink mt-1 font-normal">
                        Implementation-based <em className="italic text-butter-yellow">systems</em>
                      </h2>
                    </div>
                  </div>
                  <p className="text-[14px] leading-[21px] text-forest-muted max-w-sm">
                    Fault-tolerant backends, distributed locking, event streaming, and offline mesh infrastructure.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {implementationProjects.map((project, idx) => (
                    <UniformProjectCard
                      key={project.title}
                      project={project}
                      index={idx}
                      variant="implementation"
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SECTION 2: IDEA-BASED PROJECTS */}
          {(viewMode === "all" || viewMode === "idea") && (
            <section className="bg-warm-cream text-warm-charcoal px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
              <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-warm-border">
                  <div className="flex items-start gap-3">
                    <Lightbulb size={20} className="text-terracotta mt-2 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-xs text-muted-taupe">
                        02 / Product concepts &amp; applied AI
                      </span>
                      <h2 className="font-display text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.5px] text-warm-charcoal mt-1 font-normal">
                        Idea-based <em className="italic text-terracotta">explorations</em>
                      </h2>
                    </div>
                  </div>
                  <p className="text-[14px] leading-[21px] text-muted-taupe max-w-sm">
                    NiveshIQ, NutriSnap, CareerPath-AI, LuxeVault, and OpenGuild — built around user-facing problems.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ideaProjects.map((project, idx) => (
                    <UniformProjectCard
                      key={project.title}
                      project={project}
                      index={idx}
                      variant="idea"
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SECTION 3: WEBSITE DESIGN SHOWCASE */}
          {(viewMode === "all" || viewMode === "design") && (
            <section className="bg-soft-card text-warm-charcoal px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-t border-warm-border">
              <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-warm-border">
                  <div className="flex items-start gap-3">
                    <Palette size={20} className="text-terracotta mt-2 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-xs text-muted-taupe">
                        03 / Website design &amp; editorial craft
                      </span>
                      <h2 className="font-display text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.5px] text-warm-charcoal mt-1 font-normal">
                        Web design <em className="italic text-terracotta">showcase</em>
                      </h2>
                    </div>
                  </div>
                  <p className="text-[14px] leading-[21px] text-muted-taupe max-w-sm">
                    Design-oriented multi-page websites — Solène Café &amp; Bakery and Solara coastal resort.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {designProjects.map((project, idx) => (
                    <UniformProjectCard
                      key={project.title}
                      project={project}
                      index={idx}
                      variant="design"
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Return Bar */}
      <footer className="px-5 sm:px-8 lg:px-12 py-8 border-t border-warm-border bg-soft-card">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted-taupe">
            Shvet Ghare · Project archive
          </span>
          <Link
            href="/#projects"
            onClick={handleBackToPortfolio}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta text-on-terracotta font-medium text-[14px] hover:bg-terracotta-hover transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </footer>

      <ProjectPreviewModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
}
