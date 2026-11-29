"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";
import ProjectPreviewModal from "@/components/ui/ProjectPreviewModal";

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const isGithub = project.href?.includes("github.com");
  const [imgError, setImgError] = useState(false);
  const isImplementation = project.section === "IMPLEMENTATION";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1],
      }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group flex flex-col justify-between bg-white dark:bg-[#2A2A2A] border-2 border-[#C0C0C0]/60 dark:border-neutral-700 transition-all duration-500 hover:border-accent hover:shadow-[0_12px_32px_rgba(42,42,42,0.12)] dark:hover:shadow-[0_12px_32px_rgba(225,6,0,0.15)] overflow-hidden cursor-pointer text-left"
    >
      <div>
        {/* Visual Thumbnail */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-200 dark:bg-neutral-900 border-b border-[#C0C0C0]/40 dark:border-neutral-800">
          {project.image && !imgError ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-black">
              <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                Preview Unavailable
              </span>
            </div>
          )}

          {/* Vignette Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-60 group-hover:opacity-30 transition-opacity duration-500" />

          {/* Top-Left Category Tag */}
          <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
            <span
              className={`${
                isImplementation
                  ? "bg-[#E10600] text-white"
                  : "bg-[#C0C0C0] text-[#2A2A2A] border border-[#2A2A2A]/20"
              } font-mono font-black text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 shadow-sm`}
            >
              {project.category}
            </span>
          </div>

          {/* Top-Right Live/Repo Indicator */}
          <div className="absolute top-3.5 right-3.5 z-10">
            {isGithub ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-black/75 dark:bg-black/90 text-neutral-200 border border-neutral-700/60 backdrop-blur-md">
                <Github size={11} />
                SOURCE
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[9px] font-black uppercase tracking-wider px-2.5 py-1 bg-accent/15 text-accent border border-accent/40 backdrop-blur-md shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                LIVE SITE
              </span>
            )}
          </div>
        </div>

        {/* Card Content Area */}
        <div className="p-5 sm:p-6 flex flex-col">
          <div className="flex justify-between items-start mb-2.5">
            <h3 className="font-sans font-black text-xl sm:text-2xl leading-tight tracking-tight uppercase text-[#2A2A2A] dark:text-white group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          <p className="font-sans text-[13px] text-[#2A2A2A]/80 dark:text-[#C0C0C0] leading-relaxed font-normal mb-5 line-clamp-3">
            {project.description}
          </p>

          {/* Technologies Badges */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[9px] font-semibold text-[#2A2A2A] dark:text-[#C0C0C0] bg-[#EAEAEF] dark:bg-[#1E1E20] border border-[#C0C0C0]/60 dark:border-neutral-700 px-2 py-0.5 uppercase tracking-wide group-hover:border-accent/40 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="font-mono text-[9px] font-bold text-neutral-400 dark:text-neutral-500 px-1 py-0.5 uppercase">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Bar */}
      <div className="px-5 sm:px-6 py-3.5 border-t border-[#C0C0C0]/40 dark:border-neutral-700 bg-[#EAEAEF]/50 dark:bg-[#1E1E20]/60 flex justify-between items-center group-hover:border-accent/40 transition-colors duration-300">
        <span className="font-mono text-[10px] font-bold text-[#2A2A2A]/70 dark:text-[#C0C0C0] tracking-widest uppercase">
          {project.year} • {isGithub ? "REPOSITORY" : "PRODUCTION"}
        </span>

        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider uppercase text-neutral-500 dark:text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors duration-200">
          <span>PREVIEW</span>
          <div
            className="w-6 h-6 flex items-center justify-center rounded-none bg-[#2A2A2A] text-white dark:bg-[#C0C0C0] dark:text-[#2A2A2A] group-hover:bg-accent group-hover:text-white transition-all duration-300"
          >
            <ArrowUpRight
              size={13}
              strokeWidth={2.5}
              className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [activeSectionFilter, setActiveSectionFilter] = useState<"ALL" | "IMPLEMENTATION" | "IDEA">("ALL");
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const implementationProjects = useMemo(
    () => projects.filter((p) => p.section === "IMPLEMENTATION"),
    []
  );

  const ideaProjects = useMemo(
    () => projects.filter((p) => p.section === "IDEA"),
    []
  );

  const filterTabs = [
    { id: "ALL" as const, label: "ALL PROJECTS", count: projects.length },
    { id: "IMPLEMENTATION" as const, label: "IMPLEMENTATION FOCUSED", count: implementationProjects.length },
    { id: "IDEA" as const, label: "IDEAS", count: ideaProjects.length },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-white transition-colors duration-700 dark:bg-black text-black dark:text-white px-5 sm:px-8 md:px-16 lg:px-24 py-20 sm:py-28 md:py-32 overflow-hidden"
    >
      {/* Background Watermark 02 */}
      <div className="absolute bottom-[-5%] right-[-5%] leading-none select-none pointer-events-none z-0 overflow-hidden opacity-40 dark:opacity-80">
        <span className="font-sans font-black text-[clamp(200px,38vw,700px)] text-neutral-100 dark:text-neutral-900/30 transition-colors duration-700 block translate-x-[15%]">
          02
        </span>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-4 flex items-center gap-2"
          >
            <span>02 / SELECTED WORK</span>
            <span className="inline-block w-2 h-2 rounded-full bg-accent" />
          </motion.p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-sans font-black text-[clamp(44px,10vw,110px)] tracking-tighter uppercase leading-[0.8] text-black dark:text-white">
                FEATURED
              </h2>
              <h3 className="font-sans font-black text-[clamp(32px,7vw,75px)] tracking-tighter uppercase leading-[0.85] text-accent mt-2">
                PROJECTS
              </h3>
            </div>
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest max-w-xs text-left sm:text-right">
              Architecting high-concurrency backends, distributed systems & AI products
            </p>
          </div>

          {/* Section Filter Tabs */}
          <div className="mt-8 sm:mt-12 overflow-x-auto scrollbar-none pb-2 border-b border-neutral-200 dark:border-neutral-900">
            <div className="flex items-center gap-2 min-w-max">
              {filterTabs.map((tab) => {
                const isActive = activeSectionFilter === tab.id;
                const activeStyle =
                  tab.id === "IMPLEMENTATION"
                    ? "bg-[#E10600] text-white font-black shadow-sm"
                    : tab.id === "IDEA"
                    ? "bg-[#C0C0C0] text-[#2A2A2A] font-black shadow-sm border border-[#2A2A2A]/20"
                    : "bg-[#2A2A2A] text-white font-black shadow-sm";

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSectionFilter(tab.id)}
                    className={`font-mono text-[10px] uppercase tracking-wider px-3.5 py-2 transition-all cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? activeStyle
                        : "bg-white dark:bg-[#2A2A2A] text-[#2A2A2A] dark:text-[#C0C0C0] border border-[#C0C0C0]/60 dark:border-neutral-700 hover:border-accent"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[8px] font-bold px-1.5 py-0.5 ${
                        isActive
                          ? tab.id === "IDEA"
                            ? "bg-[#2A2A2A]/20 text-[#2A2A2A]"
                            : "bg-white/20 text-white"
                          : "bg-[#EAEAEF] dark:bg-[#1C1C1E] text-[#2A2A2A] dark:text-[#C0C0C0]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Project Sections */}
        <div className="space-y-16 sm:space-y-20">
          {/* Section 1: Implementation Focused */}
          {(activeSectionFilter === "ALL" || activeSectionFilter === "IMPLEMENTATION") && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 pb-3 border-b border-neutral-200 dark:border-neutral-900 gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-black px-2.5 py-1 bg-[#E10600] text-white uppercase tracking-wider">
                    01 / IMPLEMENTATION FOCUSED
                  </span>
                  <h4 className="font-sans font-black text-xl sm:text-2xl text-black dark:text-white uppercase tracking-tight">
                    SYSTEM ARCHITECTURE & PRODUCTION ENGINEERING
                  </h4>
                </div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                  {implementationProjects.length} PLATFORMS
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {implementationProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    onSelect={(p) => setPreviewProject(p)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Section 2: Ideas */}
          {(activeSectionFilter === "ALL" || activeSectionFilter === "IDEA") && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 pb-3 border-b border-neutral-200 dark:border-neutral-900 gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-black px-2.5 py-1 bg-[#C0C0C0] text-black uppercase tracking-wider">
                    02 / IDEAS
                  </span>
                  <h4 className="font-sans font-black text-xl sm:text-2xl text-black dark:text-white uppercase tracking-tight">
                    PRODUCT CONCEPTS & INNOVATION
                  </h4>
                </div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                  {ideaProjects.length} PLATFORMS
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {ideaProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    onSelect={(p) => setPreviewProject(p)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* In-Page Interactive Live Project Preview Modal */}
      <ProjectPreviewModal
        project={previewProject}
        isOpen={!!previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
