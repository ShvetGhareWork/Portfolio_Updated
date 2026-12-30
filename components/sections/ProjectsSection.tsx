"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { projects, getProjectSlug } from "@/lib/data";
import type { Project } from "@/lib/types";
import ProjectCaseStudyView from "@/components/sections/ProjectCaseStudyView";

const CURTAIN_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

function FeaturedProjectCard({
  project,
  displayTitle,
  romanNumeral,
  spanClass,
  aspectClass,
  backdropTint,
  imagePosition = "object-top",
  duration = 1.5,
  delay = 0,
  onSelect,
}: {
  project: Project;
  displayTitle?: string;
  romanNumeral: string;
  spanClass: string;
  aspectClass: string;
  backdropTint: string;
  imagePosition?: string;
  duration?: number;
  delay?: number;
  onSelect: (project: Project, titleEl: HTMLElement | null) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const revealed = useInView(cardRef, { once: true, amount: 0.2 });
  const isOnScreen = useInView(cardRef, { amount: 0.05 });
  const titleRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!isOnScreen || !hovered || prefersReducedMotion) {
      vid.pause();
    }
  }, [isOnScreen, hovered, prefersReducedMotion]);

  const handleHoverChange = (nextHovered: boolean) => {
    setHovered(nextHovered);
    const vid = videoRef.current;
    if (!vid || prefersReducedMotion || !isOnScreen) return;
    if (nextHovered) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <motion.article
      ref={cardRef}
      className={`${spanClass} flex flex-col gap-3`}
    >
      <motion.div
        initial={false}
        animate={
          prefersReducedMotion || revealed
            ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            : { clipPath: "inset(0 0 100% 0)", opacity: 0.6 }
        }
        transition={{ duration, delay, ease: CURTAIN_EASE }}
        className="p-[3px] border border-butter-yellow/55 bg-warm-cream"
      >
        <button
          type="button"
          onClick={() => onSelect(project, titleRef.current)}
          onMouseEnter={() => handleHoverChange(true)}
          onMouseLeave={() => handleHoverChange(false)}
          onFocus={() => handleHoverChange(true)}
          onBlur={() => handleHoverChange(false)}
          aria-label={`Inspect ${displayTitle || project.title}`}
          style={{ backgroundColor: backdropTint }}
          className={`group relative w-full ${aspectClass} overflow-hidden border border-butter-yellow/75 text-left cursor-pointer block`}
        >
          {/* Base Cover Layer */}
          {(project.previewVideo || project.image) && (
            <img
              src={project.image}
              alt={`${displayTitle || project.title} cover`}
              width={1400}
              height={788}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover ${imagePosition} transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered
                  ? "scale-[1.03] opacity-40"
                  : revealed || prefersReducedMotion
                  ? "scale-100 opacity-100"
                  : "scale-[1.06] opacity-100"
              }`}
            />
          )}

          {/* Dual-Layer Hover UI Preview Window — Slides Up From Below to Center */}
          {(project.previewVideo || project.image) && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                hovered
                  ? { y: "0%", opacity: 1, scale: 1 }
                  : { y: "110%", opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.72, ease: CURTAIN_EASE }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center p-5 sm:p-8"
            >
              <div className="w-[84%] max-w-[460px] aspect-[16/10] rounded-[4px] bg-soft-card border border-warm-charcoal/15 shadow-[0_24px_56px_-16px_rgba(31,42,36,0.28)] overflow-hidden">
                {project.previewVideo && !prefersReducedMotion ? (
                  <video
                    ref={videoRef}
                    src={isOnScreen ? project.previewVideo : undefined}
                    poster={project.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt=""
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${imagePosition}`}
                  />
                )}
              </div>
            </motion.div>
          )}
        </button>
      </motion.div>

      <div className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-baseline gap-2.5">
          <span
            style={{ fontFamily: "var(--font-cinzel)" }}
            className="text-xs sm:text-sm tracking-[0.14em] text-warm-charcoal/75 shrink-0"
          >
            {romanNumeral}.
          </span>
          <button
            ref={titleRef}
            type="button"
            onClick={() => onSelect(project, titleRef.current)}
            className="text-left font-display text-[28px] sm:text-[32px] leading-[34px] text-warm-charcoal hover:text-terracotta transition-colors duration-200 font-normal w-fit cursor-pointer"
          >
            {displayTitle || project.title}
          </button>
        </div>
        <div className="w-full h-px bg-butter-yellow/30" />
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-warm-charcoal/70">
          {project.category} / {project.technologies.slice(0, 3).join(" / ")}
        </p>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredRowIndex, setHoveredRowIndex] = useState<number | null>(null);
  const [canHoverPreview, setCanHoverPreview] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeOverlayProject, setActiveOverlayProject] = useState<Project | null>(
    null
  );
  const [flyingTitle, setFlyingTitle] = useState<{
    text: string;
    fromX: number;
    fromY: number;
    fromScale: number;
    toX: number;
    toY: number;
  } | null>(null);
  const [titleLanded, setTitleLanded] = useState(false);
  const tableRef = useRef<HTMLDivElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

  const previewYRaw = useMotionValue(0);
  const previewY = useSpring(previewYRaw, {
    stiffness: 260,
    damping: 28,
    mass: 0.75,
  });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHoverPreview(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolling(true);
      previewVideoRef.current?.pause();
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const featured = useMemo(() => {
    const medicore =
      projects.find((p) => p.title.startsWith("Self-Healing")) || projects[0];
    const ticketizer =
      projects.find((p) => p.title === "Ticketizer") || projects[2];
    const atlas = projects.find((p) => p.title === "Atlas") || projects[1];
    const sonance = projects.find((p) => p.title === "Sonance") || projects[3];
    return { medicore, ticketizer, atlas, sonance };
  }, []);

  const moreProjects = useMemo(() => {
    const featuredTitles = new Set([
      "Self-Healing Microservice Architecture",
      "Ticketizer",
      "Atlas",
      "Sonance",
    ]);
    return projects.filter((p) => !featuredTitles.has(p.title));
  }, []);

  const tableInView = useInView(tableRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!tableInView || !canHoverPreview) return;
    moreProjects.forEach((p) => {
      if (p.image) {
        const img = new window.Image();
        img.src = p.image;
      }
    });
  }, [tableInView, canHoverPreview, moreProjects]);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === "/" || window.location.pathname === "") {
        setActiveOverlayProject(null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleOpenProject = (project: Project, titleEl: HTMLElement | null) => {
    const slug = getProjectSlug(project);
    const displayText =
      project.title === "Self-Healing Microservice Architecture"
        ? "Medicore"
        : project.title;

    if (prefersReducedMotion || !titleEl) {
      window.history.pushState({ projectSlug: slug }, "", `/projects/${slug}`);
      setActiveOverlayProject(project);
      return;
    }

    const rect = titleEl.getBoundingClientRect();
    window.history.pushState({ projectSlug: slug }, "", `/projects/${slug}`);
    setTitleLanded(false);
    setActiveOverlayProject(project);

    requestAnimationFrame(() => {
      const targetEl = document.querySelector<HTMLElement>(
        "[data-case-study-hero-title]"
      );
      const tRect = targetEl?.getBoundingClientRect();
      const targetHeight =
        tRect?.height ||
        (window.innerWidth >= 1024 ? 125 : window.innerWidth >= 640 ? 87 : 49);
      const fromScale = Math.max(
        0.18,
        Math.min(0.85, rect.height / targetHeight)
      );

      setFlyingTitle({
        text: displayText,
        fromX: rect.left + rect.width / 2,
        fromY: rect.top + rect.height / 2,
        fromScale,
        toX: tRect ? tRect.left + tRect.width / 2 : window.innerWidth / 2,
        toY: tRect ? tRect.top + tRect.height / 2 : 164,
      });
    });

    window.setTimeout(() => {
      setTitleLanded(true);
      setFlyingTitle(null);
    }, 1050);
  };

  const handleCloseOverlay = () => {
    setActiveOverlayProject(null);
    setFlyingTitle(null);
    setTitleLanded(false);
    if (window.location.pathname !== "/") {
      window.history.pushState(null, "", "/#projects");
    }
  };

  const handleRowHover = (index: number, el: HTMLElement) => {
    if (!canHoverPreview) return;
    const rowTop = el.offsetTop;
    const rowHeight = el.offsetHeight;
    const cardHeight = window.innerWidth >= 1280 ? 225 : 180;
    previewYRaw.set(rowTop + rowHeight / 2 - cardHeight / 2);
    if (hoveredRowIndex !== index) {
      setHoveredRowIndex(index);
    }
  };

  const handleViewArchive = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      e.preventDefault();
      doc.startViewTransition(() => {
        router.push("/projects");
      });
    }
  };

  const hoveredProject =
    hoveredRowIndex !== null ? moreProjects[hoveredRowIndex] : null;

  return (
    <section
      id="projects"
      className="bg-warm-cream text-warm-charcoal px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24 border-b border-warm-border"
    >
      <div className="max-w-[1480px] mx-auto flex flex-col gap-16 sm:gap-20">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-warm-border">
          <div>
            <span
              style={{ fontFamily: "var(--font-cinzel)" }}
              className="text-[11px] tracking-[0.16em] uppercase text-warm-charcoal/80"
            >
              Selected works
            </span>
            <h2 className="font-display text-[36px] sm:text-[52px] lg:text-[60px] leading-[1.06] tracking-[-1px] text-warm-charcoal mt-2 font-normal">
              Featured <em className="italic text-terracotta">systems</em>
            </h2>
          </div>
          <p className="text-[15px] leading-[23px] text-warm-charcoal/75 max-w-sm">
            Distributed backend engines, microservices platforms, and desktop tooling built for resilience.
          </p>
        </div>

        {/* Part 1: Variable-Size Asymmetrical 2x2 Showcase (Ditto Layout) */}
        <div className="w-full flex flex-col gap-16 sm:gap-24 lg:gap-28">
          {/* Row 1: Smaller Left (4 cols) + 2-col center gap + Larger Right (6 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
            <FeaturedProjectCard
              project={featured.medicore}
              displayTitle="Medicore"
              romanNumeral="I"
              spanClass="md:col-span-4"
              aspectClass="aspect-[4/3]"
              backdropTint="#EAE4D8"
              duration={1.25}
              delay={0}
              onSelect={handleOpenProject}
            />
            <FeaturedProjectCard
              project={featured.ticketizer}
              romanNumeral="II"
              spanClass="md:col-span-6 md:col-start-7"
              aspectClass="aspect-[16/10]"
              backdropTint="#E6DFD2"
              duration={1.9}
              delay={0.28}
              onSelect={handleOpenProject}
            />
          </div>

          {/* Row 2: Larger Left (6 cols) + 2-col center gap + Smaller Right (4 cols, offset down) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
            <FeaturedProjectCard
              project={featured.atlas}
              romanNumeral="III"
              spanClass="md:col-span-6"
              aspectClass="aspect-[16/10]"
              backdropTint="#F0EDE4"
              duration={1.45}
              delay={0.08}
              onSelect={handleOpenProject}
            />
            <FeaturedProjectCard
              project={featured.sonance}
              romanNumeral="IV"
              spanClass="md:col-span-4 md:col-start-9 md:mt-16 lg:mt-20"
              aspectClass="aspect-[4/3]"
              backdropTint="#EBE5D9"
              imagePosition="object-center"
              duration={2.1}
              delay={0.35}
              onSelect={handleOpenProject}
            />
          </div>
        </div>

        {/* Part 2: [ MORE PROJECTS ] Carved Stone Panel Index */}
        <div className="pt-4 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              style={{ fontFamily: "var(--font-cinzel)" }}
              className="text-[11px] tracking-[0.16em] uppercase text-warm-charcoal/80"
            >
              More projects
            </span>
          </div>

          <div
            ref={tableRef}
            onMouseLeave={() => setHoveredRowIndex(null)}
            className="relative bg-[#FAF7F0] border border-butter-yellow/35"
          >
            {moreProjects.map((project, idx) => {
              const isRowHovered = hoveredRowIndex === idx;
              return (
                <button
                  key={project.title}
                  type="button"
                  onMouseEnter={(e) => handleRowHover(idx, e.currentTarget)}
                  onFocus={(e) => handleRowHover(idx, e.currentTarget)}
                  onClick={(e) =>
                    handleOpenProject(
                      project,
                      e.currentTarget.querySelector("[data-row-title]")
                    )
                  }
                  className="group relative w-full text-left border-b border-butter-yellow/30 last:border-b-0 py-4 sm:py-5 px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 items-center gap-1.5 sm:gap-6 cursor-pointer overflow-hidden transition-colors duration-200 hover:bg-[#F4EFE4]"
                >
                  <span
                    data-row-title
                    className={`relative z-10 sm:col-span-5 lg:col-span-3 font-display text-[24px] sm:text-[28px] leading-[1.15] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-fit ${
                      isRowHovered
                        ? "translate-x-2 text-terracotta"
                        : "translate-x-0 text-warm-charcoal"
                    }`}
                  >
                    {project.title}
                  </span>

                  <span
                    className={`relative z-10 sm:col-span-7 lg:col-span-5 lg:col-start-4 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                      isRowHovered ? "text-warm-charcoal" : "text-warm-charcoal/70"
                    }`}
                  >
                    {project.category} / {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                </button>
              );
            })}

            {/* One Reusable Floating Preview Frame — Moved with MotionValue Transform, Hidden While Scrolling & On Touch */}
            {canHoverPreview && (
              <motion.div
                aria-hidden="true"
                style={{ y: previewY }}
                animate={{
                  opacity: hoveredProject && !isScrolling ? 1 : 0,
                  scale: hoveredProject && !isScrolling ? 1 : 0.95,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.18, ease: CURTAIN_EASE }
                }
                className="hidden lg:block pointer-events-none absolute right-2 top-0 w-[300px] xl:w-[380px] h-[180px] xl:h-[225px] z-20 rounded-[4px] border border-warm-charcoal/15 bg-soft-card shadow-[0_24px_48px_-14px_rgba(23,19,15,0.28)] overflow-hidden"
              >
                {hoveredProject?.previewVideo && !prefersReducedMotion && !isScrolling ? (
                  <video
                    ref={previewVideoRef}
                    src={hoveredProject.previewVideo}
                    poster={hoveredProject.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover"
                  />
                ) : hoveredProject?.image ? (
                  <img
                    src={hoveredProject.image}
                    alt=""
                    width={1400}
                    height={788}
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                ) : null}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* In-Place Zero-Flicker Case Study Overlay */}
      {activeOverlayProject && (
        <ProjectCaseStudyView
          project={activeOverlayProject}
          isOverlay
          hideHeroTitle={Boolean(flyingTitle) && !titleLanded}
          revealReady={!flyingTitle || titleLanded}
          onClose={handleCloseOverlay}
        />
      )}

      {/* Pixel-Exact Title-to-Hero Glide Overlay */}
      <AnimatePresence>
        {flyingTitle && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9999] pointer-events-none"
          >
            <motion.span
              initial={{
                left: flyingTitle.fromX,
                top: flyingTitle.fromY,
                x: "-50%",
                y: "-50%",
                scale: flyingTitle.fromScale,
              }}
              animate={{
                left: flyingTitle.toX,
                top: flyingTitle.toY,
                x: "-50%",
                y: "-50%",
                scale: 1,
              }}
              transition={{ duration: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed font-display text-[52px] sm:text-[92px] lg:text-[132px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-3px] text-warm-charcoal whitespace-nowrap origin-center"
            >
              {flyingTitle.text}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
