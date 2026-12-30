"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowUpRight, Github, Maximize2, X } from "lucide-react";
import type { Project } from "@/lib/types";
import {
  getNextProject,
  getProjectBySlug,
  getProjectDisplayTitle,
  getProjectSlug,
} from "@/lib/data";

const CURTAIN_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

function EditorialSkeleton({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-[#ECEBF3] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-warm-border/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-warm-charcoal/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-terracotta/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-warm-charcoal/10" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-taupe">
          {label}
        </span>
      </div>

      <div className="my-auto grid grid-cols-12 gap-4 py-4 animate-pulse">
        <div className="col-span-5 h-20 sm:h-28 bg-soft-card/80 border border-warm-border/70" />
        <div className="col-span-7 flex flex-col gap-3 justify-center">
          <div className="h-3.5 w-3/4 bg-warm-charcoal/10" />
          <div className="h-3 w-full bg-warm-charcoal/8" />
          <div className="h-3 w-5/6 bg-warm-charcoal/8" />
          <div className="h-8 w-28 bg-terracotta/15 mt-2" />
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-warm-border/70 font-mono text-[10px] text-muted-taupe">
        <span>System preview</span>
        <span>Visual plate</span>
      </div>
    </div>
  );
}

function CurtainMediaPlate({
  src,
  videoSrc,
  alt,
  aspectClass,
  skeletonLabel,
  imagePosition = "object-top",
  priority = false,
  revealReady = true,
  duration = 1.55,
  delay = 0,
  contain = false,
  expandable = false,
}: {
  src?: string;
  videoSrc?: string;
  alt: string;
  aspectClass: string;
  skeletonLabel: string;
  imagePosition?: string;
  priority?: boolean;
  revealReady?: boolean;
  duration?: number;
  delay?: number;
  contain?: boolean;
  expandable?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(priority && revealReady);
  const [enlarged, setEnlarged] = useState(false);

  useEffect(() => {
    if (priority && revealReady) {
      setRevealed(true);
    }
  }, [priority, revealReady]);

  useEffect(() => {
    if (!enlarged) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEnlarged(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enlarged]);

  const canExpand = Boolean(expandable && src);

  return (
    <>
      <motion.div
        onViewportEnter={() => {
          if (revealReady) setRevealed(true);
        }}
        viewport={{ once: true, amount: 0.18 }}
        className="w-full"
      >
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : priority && videoSrc
              ? { opacity: 0, y: 18, scale: 0.985 }
              : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
          }
          animate={
            prefersReducedMotion || (revealReady && revealed)
              ? priority && videoSrc
                ? { opacity: 1, y: 0, scale: 1 }
                : { clipPath: "inset(0 0 0% 0)", opacity: 1 }
              : priority && videoSrc
              ? { opacity: 0, y: 18, scale: 0.985 }
              : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
          }
          transition={{
            duration: priority && videoSrc ? Math.min(duration, 0.85) : duration,
            delay,
            ease: CURTAIN_EASE,
          }}
          onClick={canExpand ? () => setEnlarged(true) : undefined}
          role={canExpand ? "button" : undefined}
          tabIndex={canExpand ? 0 : undefined}
          onKeyDown={
            canExpand
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setEnlarged(true);
                  }
                }
              : undefined
          }
          aria-label={canExpand ? `Enlarge ${alt}` : undefined}
          className={`group relative w-full ${aspectClass} rounded-[4px] overflow-hidden border border-warm-border ${
            videoSrc
              ? "bg-forest-ink"
              : contain && src
              ? "bg-[#0B0F19]"
              : "bg-soft-card"
          } ${canExpand ? "cursor-zoom-in" : ""}`}
        >
          {videoSrc && !prefersReducedMotion ? (
            <video
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
          ) : src ? (
            <img
              src={src}
              alt={alt}
              className={`w-full h-full ${
                contain ? "object-contain p-2 sm:p-3" : `object-cover ${imagePosition}`
              }`}
            />
          ) : (
            <EditorialSkeleton label={skeletonLabel} />
          )}

          {canExpand && (
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-ink/85 text-on-forest-ink border border-white/15 font-mono text-[10px] uppercase tracking-[0.12em] opacity-85 group-hover:opacity-100 group-hover:bg-terracotta transition-all duration-200">
              <Maximize2 size={11} aria-hidden="true" />
              <span>Enlarge</span>
            </span>
          )}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {enlarged && src && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setEnlarged(false)}
              className="fixed inset-0 bg-forest-ink/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: CURTAIN_EASE }}
              className="relative z-10 max-w-[94vw] max-h-[90vh] rounded-[10px] border border-white/15 bg-[#0B0F19] p-3 sm:p-5 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.65)] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-forest-muted">
                  {skeletonLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setEnlarged(false)}
                  aria-label="Close enlarged view"
                  className="w-8 h-8 rounded-[8px] border border-white/15 bg-white/5 text-on-forest-ink hover:bg-terracotta flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
              <img
                src={src}
                alt={alt}
                className="max-w-[88vw] max-h-[76vh] w-auto h-auto object-contain mx-auto"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function LiveSitePreviewPlate({
  liveUrl,
  repoUrl,
  title,
  duration = 1.6,
  delay = 0.08,
}: {
  liveUrl: string | null;
  repoUrl: string | null;
  title: string;
  duration?: number;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      onViewportEnter={() => setRevealed(true)}
      viewport={{ once: true, amount: 0.18 }}
      className="w-full"
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
        }
        animate={
          prefersReducedMotion || revealed
            ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
        }
        transition={{ duration, delay, ease: CURTAIN_EASE }}
        className="w-full aspect-[4/3] rounded-[4px] overflow-hidden border border-warm-border bg-soft-card flex flex-col"
      >
        {liveUrl ? (
          <div className="group relative flex-1 flex flex-col overflow-hidden">
            {/* Minimal Browser Top Bar */}
            <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-warm-border bg-warm-cream/85 shrink-0">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-warm-charcoal/20" />
                <span className="w-2 h-2 rounded-full bg-terracotta/45" />
                <span className="w-2 h-2 rounded-full bg-warm-charcoal/20" />
              </div>
              <span className="font-mono text-[10px] text-muted-taupe truncate max-w-[200px]">
                {liveUrl.replace(/^https?:\/\//, "")}
              </span>
              <ArrowUpRight size={13} className="text-terracotta shrink-0" aria-hidden="true" />
            </div>

            {/* Live Scaled Site Iframe */}
            <div className="relative flex-1 bg-warm-cream overflow-hidden">
              <iframe
                src={liveUrl}
                title={`${title} live site preview`}
                loading="lazy"
                className="border-0 pointer-events-none origin-top-left"
                style={{
                  width: "166.66%",
                  height: "166.66%",
                  transform: "scale(0.6)",
                }}
              />
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} live site`}
                className="absolute inset-0 z-10 flex items-end justify-end p-3.5 bg-transparent group-hover:bg-forest-ink/10 transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-forest-ink text-on-forest-ink group-hover:bg-terracotta font-mono text-[10px] uppercase tracking-[0.12em] shadow-[0_10px_24px_-8px_rgba(23,19,15,0.35)] transition-colors duration-200">
                  <span>Open live site</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        ) : (
          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between bg-warm-cream/55">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-warm-border">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-taupe">
                Fig 02 — Interface &amp; Layout
              </span>
              <span className="px-2.5 py-0.5 rounded-full border border-warm-border bg-soft-card font-mono text-[10px] uppercase tracking-[0.1em] text-muted-taupe">
                Not deployed
              </span>
            </div>

            <div className="my-auto py-4 flex flex-col gap-2">
              <p className="font-display text-2xl sm:text-[26px] leading-tight text-warm-charcoal font-normal">
                Live preview not <em className="italic text-terracotta">deployed</em>
              </p>
              <p className="text-[13px] leading-[1.55] text-muted-taupe max-w-sm">
                This system runs as a backend or local desktop architecture without a public web deployment. Refer to GitHub for source code and setup.
              </p>
            </div>

            <div className="pt-3 border-t border-warm-border flex items-center justify-between gap-3">
              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[9px] bg-forest-ink text-on-forest-ink hover:bg-terracotta font-mono text-[11px] uppercase tracking-[0.1em] transition-colors"
                >
                  <Github size={13} aria-hidden="true" />
                  <span>Refer GitHub for more</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-muted-taupe">
                  Source available on request
                </span>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ProjectCaseStudyView({
  project: initialProject,
  nextProject: _initialNextProject,
  isOverlay = false,
  hideHeroTitle = false,
  revealReady = true,
  onClose,
}: {
  project: Project;
  nextProject?: Project;
  isOverlay?: boolean;
  hideHeroTitle?: boolean;
  revealReady?: boolean;
  onClose?: () => void;
}) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState(() =>
    getProjectSlug(initialProject)
  );

  const project = useMemo(
    () => getProjectBySlug(activeSlug) || initialProject,
    [activeSlug, initialProject]
  );
  const nextProject = useMemo(
    () => getNextProject(activeSlug),
    [activeSlug]
  );

  const displayTitle = getProjectDisplayTitle(project);
  const nextDisplayTitle = getProjectDisplayTitle(nextProject);
  const nextSlug = getProjectSlug(nextProject);
  const isSonance = displayTitle === "Sonance";
  const imagePosition = isSonance ? "object-center" : "object-top";

  const extraGallery = project.gallery ?? [];
  const externalUrl = project.liveUrl || project.href;
  const liveSiteUrl =
    project.liveUrl ||
    (project.href && !project.href.includes("github.com") ? project.href : null);
  const repoUrl = project.href?.includes("github.com") ? project.href : null;

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const upNextRef = useRef<HTMLDivElement | null>(null);
  const upNextTitleRef = useRef<HTMLDivElement | null>(null);
  const hasAutoNavigated = useRef(false);
  const scrollProgressMv = useMotionValue(0);
  const [glidingNext, setGlidingNext] = useState<{
    text: string;
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
  } | null>(null);
  const [internalHandoff, setInternalHandoff] = useState(false);

  const fillClip = useTransform(
    scrollProgressMv,
    [0.05, 0.95],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );

  // Lock body scroll & pause Lenis when rendered as an in-page overlay
  useEffect(() => {
    if (!isOverlay) return;
    window.__lenis?.stop();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
    };
  }, [isOverlay, onClose]);

  const switchToProjectInPlace = useCallback(
    (slug: string) => {
      const titleEl = upNextTitleRef.current;
      if (prefersReducedMotion || !titleEl) {
        window.history.pushState({ projectSlug: slug }, "", `/projects/${slug}`);
        setActiveSlug(slug);
        return;
      }

      const rect = titleEl.getBoundingClientRect();
      const targetCenterY =
        window.innerWidth >= 1024 ? 154 : window.innerWidth >= 640 ? 128 : 104;

      setInternalHandoff(true);
      setGlidingNext({
        text: nextDisplayTitle,
        fromX: rect.left + rect.width / 2,
        fromY: rect.top + rect.height / 2,
        toX: window.innerWidth / 2,
        toY: targetCenterY,
      });

      window.setTimeout(() => {
        window.history.pushState({ projectSlug: slug }, "", `/projects/${slug}`);
        setActiveSlug(slug);
      }, 450);

      window.setTimeout(() => {
        setGlidingNext(null);
        setInternalHandoff(false);
      }, 1050);
    },
    [nextDisplayTitle, prefersReducedMotion]
  );

  useEffect(() => {
    hasAutoNavigated.current = false;
    scrollProgressMv.set(0);

    if (isOverlay) {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } else {
      window.__lenis?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }

    const updateProgress = () => {
      const upEl = upNextRef.current;
      if (!upEl) return;
      const containerEl = scrollContainerRef.current;
      const upRect = upEl.getBoundingClientRect();
      const viewTop =
        isOverlay && containerEl ? containerEl.getBoundingClientRect().top : 0;
      const viewHeight =
        isOverlay && containerEl ? containerEl.clientHeight : window.innerHeight;
      const totalScrollable = Math.max(1, upRect.height - viewHeight);
      const scrolledInto = viewTop - upRect.top;
      const progress = Math.max(0, Math.min(1, scrolledInto / totalScrollable));

      scrollProgressMv.set(progress);

      if (progress >= 0.97 && !hasAutoNavigated.current) {
        hasAutoNavigated.current = true;
        window.setTimeout(() => {
          switchToProjectInPlace(nextSlug);
        }, 180);
      }
    };

    const target: EventTarget =
      isOverlay && scrollContainerRef.current ? scrollContainerRef.current : window;
    target.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    const rafId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(rafId);
      target.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeSlug, isOverlay, nextSlug, scrollProgressMv, switchToProjectInPlace]);

  const handleBackToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClose) {
      e.preventDefault();
      onClose();
    }
  };

  const effectiveHideHeroTitle = hideHeroTitle || internalHandoff;
  const effectiveRevealReady = revealReady && !internalHandoff;

  return (
    <motion.div
      ref={scrollContainerRef}
      data-lenis-prevent={isOverlay ? true : undefined}
      initial={{ opacity: isOverlay && !prefersReducedMotion ? 0 : 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: CURTAIN_EASE }}
      className={
        isOverlay
          ? "fixed inset-0 z-[9995] overflow-y-auto bg-warm-cream text-warm-charcoal"
          : "min-h-screen bg-warm-cream text-warm-charcoal"
      }
    >
      {/* Minimal Sticky Header — fades in after title lands */}
      <motion.header
        initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
        animate={{ opacity: prefersReducedMotion || effectiveRevealReady ? 1 : 0 }}
        transition={{ duration: 0.55, ease: CURTAIN_EASE }}
        className="sticky top-0 z-30 px-5 sm:px-8 lg:px-12 py-3.5 border-b border-warm-border bg-soft-card"
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            onClick={handleBackToProjects}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-warm-charcoal hover:text-terracotta transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Projects</span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                if (onClose) onClose();
                router.push("/projects");
              }}
              className="hidden sm:inline font-mono text-[11px] tracking-[0.12em] uppercase text-muted-taupe hover:text-terracotta transition-colors cursor-pointer"
            >
              All archive
            </button>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-warm-charcoal">
              PROJECTS / {displayTitle.toUpperCase()}
            </span>
          </div>
        </div>
      </motion.header>

      <main key={activeSlug}>
        {/* Hero: Giant Centered Title + Curtain-Wipe Visual */}
        <section className="px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-8 sm:gap-12">
            <h1
              data-case-study-hero-title
              className={`font-display text-center text-[52px] sm:text-[92px] lg:text-[132px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-3px] text-warm-charcoal font-normal ${
                effectiveHideHeroTitle ? "opacity-0" : "opacity-100"
              }`}
            >
              {displayTitle}
            </h1>

            <CurtainMediaPlate
              src={project.image}
              videoSrc={project.previewVideo}
              alt={`${displayTitle} showcase`}
              aspectClass="aspect-[16/10]"
              skeletonLabel={`Fig 01 — ${displayTitle}`}
              imagePosition={imagePosition}
              duration={1.75}
              revealReady={effectiveRevealReady}
              priority
            />
          </div>
        </section>

        {/* Overview + Metadata Split */}
        <motion.section
          initial={false}
          animate={{ opacity: prefersReducedMotion || effectiveRevealReady ? 1 : 0 }}
          transition={{ duration: 0.65, delay: effectiveRevealReady ? 0.15 : 0, ease: CURTAIN_EASE }}
          className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-t border-warm-border"
        >
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <p className="text-[19px] sm:text-[23px] leading-[1.55] text-warm-charcoal">
                {project.idea.pitch}
              </p>
              <p className="text-[16px] leading-[26px] text-muted-taupe">
                {project.description}
              </p>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6 pt-2 lg:pt-0 border-t lg:border-t-0 border-warm-border">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-taupe mb-1.5">
                  Category
                </p>
                <p className="text-[15px] text-warm-charcoal">
                  {project.category} · {project.year}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-taupe mb-2">
                  Tech stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-soft-card border border-warm-border font-mono text-[11px] text-warm-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(externalUrl || repoUrl) && (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-warm-charcoal hover:text-terracotta-hover underline underline-offset-4"
                    >
                      <span>Live site</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-warm-charcoal hover:text-terracotta underline underline-offset-4"
                    >
                      <Github size={13} aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>
        </motion.section>

        {/* Visual Spread 01 (Asymmetrical Gallery / Skeletons) */}
        <section className="px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-5">
              <LiveSitePreviewPlate
                liveUrl={liveSiteUrl}
                repoUrl={repoUrl}
                title={displayTitle}
                duration={1.6}
                delay={0.08}
              />
            </div>
            <div className="md:col-span-6 md:col-start-7 md:mt-16">
              <CurtainMediaPlate
                src={project.archImage || extraGallery[1]}
                alt={`${displayTitle} system architecture view`}
                aspectClass="aspect-[16/10]"
                skeletonLabel={`Fig 03 — Architecture Flow`}
                duration={2.1}
                delay={0.35}
                contain
                expandable
              />
            </div>
          </div>
        </section>

        {/* Narrative Block 1: Challenges & Solution */}
        <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-t border-warm-border">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.6px] text-warm-charcoal font-normal">
                Problem, challenges &amp; <em className="italic text-terracotta">solution</em>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-5 text-[17px] leading-[28px] text-warm-charcoal/90">
              <p>{project.idea.whyItWasMade}</p>
              <p>{project.idea.problemSolved}</p>
              <p className="text-muted-taupe text-[16px] leading-[26px]">
                {project.implementation.architecture}
              </p>
            </div>
          </div>
        </section>

        {/* Narrative Block 2: System Design Highlights */}
        <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-t border-warm-border bg-soft-card">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.6px] text-warm-charcoal font-normal">
                Engineering &amp; <em className="italic text-terracotta">outcomes</em>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-6">
              <ul className="flex flex-col gap-3.5 text-[16px] leading-[26px] text-warm-charcoal list-disc pl-5">
                {project.implementation.systemDesignHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="pt-4 border-t border-warm-border font-mono text-xs leading-relaxed text-muted-taupe">
                Reliability &amp; scalability: {project.implementation.reliabilityScalability}
              </p>
            </div>
          </div>
        </section>

        {/* Closing Contact Prompt */}
        <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-warm-border bg-warm-cream">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="font-display text-[44px] sm:text-[64px] leading-[1.02] tracking-[-1.2px] text-warm-charcoal font-normal">
                Let’s work <em className="italic text-terracotta">together</em>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 flex flex-col gap-4">
              <p className="text-[15px] leading-[23px] text-muted-taupe">
                Open to backend engineering internships and full-time distributed systems roles.
              </p>
              <Link
                href="/#contact"
                onClick={() => {
                  if (onClose) onClose();
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-warm-charcoal hover:text-terracotta-hover w-fit underline underline-offset-4"
              >
                <span>Contact me</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Lavish [ UP NEXT ] Sticky Scroll-Fill Runway */}
        <div
          ref={upNextRef}
          className="relative h-[240vh] border-t border-warm-border bg-soft-card"
        >
          <div className="sticky top-0 h-screen flex flex-col justify-between overflow-hidden">
            {/* Architectural Grid Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-4 sm:grid-cols-8"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="border-r border-warm-border/55 h-full" />
              ))}
            </div>

            <button
              type="button"
              onClick={() => switchToProjectInPlace(nextSlug)}
              className="relative z-10 flex-1 w-full px-5 sm:px-10 py-20 flex flex-col items-center justify-center gap-6 text-center cursor-pointer"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-taupe">
                [ Up next ]
              </span>

              {/* Hollow Outlined Title + Scroll-Driven Bottom-to-Top Fill */}
              <div
                ref={upNextTitleRef}
                className="relative inline-block select-none"
              >
                <span
                  aria-hidden="true"
                  style={{
                    WebkitTextStroke: "1.5px #17130F",
                    color: "transparent",
                  }}
                  className="font-display text-[52px] sm:text-[92px] lg:text-[132px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-3px] block"
                >
                  {nextDisplayTitle}
                </span>

                <motion.span
                  style={{
                    clipPath: prefersReducedMotion ? "inset(0% 0 0 0)" : fillClip,
                  }}
                  className="font-display text-[52px] sm:text-[92px] lg:text-[132px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-3px] text-warm-charcoal absolute inset-0 block"
                >
                  {nextDisplayTitle}
                </motion.span>
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-taupe">
                <span>Keep scrolling</span>
                <ArrowDown size={13} aria-hidden="true" />
              </span>
            </button>

            <footer className="relative z-10 border-t border-warm-border px-5 sm:px-8 lg:px-12 py-6 bg-soft-card/90">
              <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-taupe">
                <span>Shvet Ghare</span>
                <div className="flex items-center gap-5">
                  <a
                    href="https://github.com/ShvetGhareWork"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-warm-charcoal transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shvetghare1234"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-warm-charcoal transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </main>

      {/* Smooth Upward Title Glide on [ Up next ] Transition */}
      <AnimatePresence>
        {glidingNext && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: CURTAIN_EASE }}
            className="fixed inset-0 z-[9998] bg-[#F4F0E8] pointer-events-none"
          >
            <motion.span
              initial={{
                left: glidingNext.fromX,
                top: glidingNext.fromY,
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                left: glidingNext.toX,
                top: glidingNext.toY,
                x: "-50%",
                y: "-50%",
              }}
              transition={{ duration: 1.0, ease: CURTAIN_EASE }}
              className="fixed font-display text-[52px] sm:text-[92px] lg:text-[132px] leading-[0.95] tracking-[-1.5px] sm:tracking-[-3px] text-warm-charcoal whitespace-nowrap"
            >
              {glidingNext.text}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
