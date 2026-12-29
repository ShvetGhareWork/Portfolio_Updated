"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useResumeModal } from "@/components/ResumeModalProvider";
import DinoGameModal from "@/components/ui/DinoGameModal";

function CrosshairQuad() {
  return (
    <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`group/plus flex items-center justify-center text-muted-taupe/55 font-mono text-2xl xl:text-[26px] leading-none select-none transition-colors duration-200 hover:bg-soft-card/70 ${
            i % 2 === 0 ? "border-r border-warm-border/70" : ""
          } ${i < 2 ? "border-b border-warm-border/70" : ""}`}
        >
          <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/plus:rotate-[360deg] group-hover/plus:scale-125 group-hover/plus:text-terracotta">
            +
          </span>
        </div>
      ))}
    </div>
  );
}

const ODOMETER_DIGITS = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
];

function OdometerDigit({
  target,
  startOffset = 4,
  delay = 0.35,
  hoverDelay = 0,
  rollTrigger = 0,
  active,
  reducedMotion,
}: {
  target: number;
  startOffset?: number;
  delay?: number;
  hoverDelay?: number;
  rollTrigger?: number;
  active: boolean;
  reducedMotion: boolean | null;
}) {
  const initialY = `-${startOffset * 5}%`;
  const targetY = `-${(10 + target) * 5}%`;
  const isHoverRoll = rollTrigger > 0;

  return (
    <span className="inline-block h-[1.3em] leading-[1.3em] overflow-hidden align-middle select-none">
      <motion.span
        key={rollTrigger}
        initial={isHoverRoll && !reducedMotion ? { y: `-${((target + 3) % 10) * 5}%` } : false}
        animate={
          reducedMotion
            ? { y: targetY }
            : active
              ? { y: targetY }
              : { y: initialY }
        }
        transition={{
          duration: isHoverRoll ? 1.35 : 1.9,
          delay: isHoverRoll ? hoverDelay : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex flex-col items-center"
      >
        {ODOMETER_DIGITS.map((digit, idx) => (
          <span
            key={idx}
            className="h-[1.3em] leading-[1.3em] flex items-center justify-center"
          >
            {digit}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

const navLinks = [
  { num: "01", label: "Profile", href: "#about" },
  { num: "02", label: "Spreads", href: "#projects" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "Index", href: "#skills" },
];

const INITIAL_DESKTOP_SLOTS = [
  "empty-1",
  "viewfinder",
  "github",
  "quad-1",
  "empty-2",
  "empty-3",
  "year-2026",
  "resume",
  "linkedin",
  "quad-2",
  "quad-3",
  "mumbai",
  "empty-4",
  "empty-5",
  "gmail",
  "arrow",
  "empty-6",
  "starburst",
  "empty-7",
  "empty-8",
  "quad-4",
  "empty-9",
  "empty-10",
  "empty-11",
] as const;

const BLOCK_ENTRANCE_DELAY: Record<string, number> = {
  github: 0.3,
  "year-2026": 0.35,
  "quad-1": 0.42,
  resume: 0.5,
  "quad-4": 0.55,
  "quad-2": 0.72,
  viewfinder: 0.85,
  linkedin: 0.85,
  "quad-3": 0.92,
  gmail: 0.95,
  mumbai: 1.0,
  arrow: 1.05,
  starburst: 1.15,
};

export default function HeroSection() {
  const { openResumeModal } = useResumeModal();
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [dinoOpen, setDinoOpen] = useState(false);
  const [yearRollCount, setYearRollCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [desktopSlots, setDesktopSlots] = useState<string[]>([...INITIAL_DESKTOP_SLOTS]);
  const [dropTargetIdx, setDropTargetIdx] = useState<number | null>(null);
  const didDragRef = useRef(false);

  const findSlotAtPoint = (clientX: number, clientY: number): number | null => {
    const slotEls = document.querySelectorAll<HTMLElement>("[data-hero-slot]");
    for (const el of slotEls) {
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        const idx = Number(el.dataset.heroSlot);
        return Number.isNaN(idx) ? null : idx;
      }
    }
    return null;
  };

  const getClientCoords = (
    event: MouseEvent | TouchEvent | PointerEvent,
    fallbackPoint: { x: number; y: number }
  ) => {
    if ("clientX" in event && typeof event.clientX === "number") {
      return { x: event.clientX, y: event.clientY };
    }
    if ("changedTouches" in event && event.changedTouches.length > 0) {
      return {
        x: event.changedTouches[0].clientX,
        y: event.changedTouches[0].clientY,
      };
    }
    return {
      x: fallbackPoint.x - window.scrollX,
      y: fallbackPoint.y - window.scrollY,
    };
  };

  const renderDesktopSlot = (slotIdx: number, heightClass: string) => {
    const blockId = desktopSlots[slotIdx];
    const isEmpty = blockId.startsWith("empty-");
    const entranceDelay = BLOCK_ENTRANCE_DELAY[blockId] ?? 0.9;
    const isDropTarget = dropTargetIdx === slotIdx;

    const renderBlockInner = () => {
      switch (blockId) {
        case "viewfinder":
          return (
            <motion.button
              type="button"
              onClick={() => {
                if (didDragRef.current) return;
                setDinoOpen(true);
              }}
              aria-label="Play Dino Runner game"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing hover:bg-soft-card/85 transition-colors duration-200"
            >
              <motion.div
                variants={{
                  hover: { width: 68, height: 34 },
                  tap: { scale: 0.94 },
                }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="relative w-7 h-7 flex items-center justify-center"
              >
                <span className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
                <span className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
                <span className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
                <span className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-0 transition-all duration-150" />
                <motion.span
                  variants={{
                    hover: { opacity: 1, scale: 1 },
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute font-mono text-[10px] tracking-[0.22em] uppercase text-terracotta font-semibold select-none"
                >
                  DINO
                </motion.span>
              </motion.div>
            </motion.button>
          );

        case "github":
          return (
            <motion.a
              href="https://github.com/ShvetGhareWork"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) e.preventDefault();
              }}
              whileHover={prefersReducedMotion ? undefined : "hover"}
              className="group w-full h-full flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
            >
              <motion.div
                variants={{
                  hover: {
                    x: -6,
                    y: -6,
                    rotate: -45,
                    transition: { type: "spring", stiffness: 260, damping: 18 },
                  },
                }}
              >
                <img
                  src="/icons/github.jpg"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-12 h-12 object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </motion.div>
            </motion.a>
          );

        case "linkedin":
          return (
            <motion.a
              href="https://www.linkedin.com/in/shvetghare1234"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) e.preventDefault();
              }}
              whileHover={prefersReducedMotion ? undefined : "hover"}
              className="group w-full h-full flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
            >
              <motion.div
                variants={{
                  hover: {
                    x: -6,
                    y: -6,
                    rotate: -45,
                    transition: { type: "spring", stiffness: 260, damping: 18 },
                  },
                }}
              >
                <img
                  src="/icons/linkedin.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-12 h-12 object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </motion.div>
            </motion.a>
          );

        case "gmail":
          return (
            <motion.a
              href="#contact"
              aria-label="Contact Shvet Ghare"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) e.preventDefault();
              }}
              whileHover={prefersReducedMotion ? undefined : "hover"}
              className="group w-full h-full flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
            >
              <motion.div
                variants={{
                  hover: {
                    x: -6,
                    y: -6,
                    rotate: -45,
                    transition: { type: "spring", stiffness: 260, damping: 18 },
                  },
                }}
              >
                <img
                  src="/icons/gmail.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-12 h-12 object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </motion.div>
            </motion.a>
          );

        case "resume":
          return (
            <motion.button
              type="button"
              onClick={() => {
                if (didDragRef.current) return;
                openResumeModal();
              }}
              aria-label="Open Resume"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group relative w-full h-full flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200 cursor-grab active:cursor-grabbing overflow-hidden"
            >
              <motion.div
                variants={{
                  hover: {
                    x: -6,
                    y: -6,
                    rotate: -45,
                    transition: { type: "spring", stiffness: 260, damping: 18 },
                  },
                  tap: { scale: 0.92 },
                }}
              >
                <img
                  src="/icons/resume.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-12 h-12 object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </motion.div>
              <motion.span
                variants={{ hover: { opacity: 1, y: 0 } }}
                initial={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-2.5 font-mono text-[9px] tracking-[0.18em] uppercase text-warm-charcoal"
              >
                Resume
              </motion.span>
            </motion.button>
          );

        case "year-2026": {
          const yearDigits = String(new Date().getFullYear())
            .padStart(4, "0")
            .split("")
            .map(Number);

          return (
            <div
              onMouseEnter={() => {
                if (!prefersReducedMotion) {
                  setYearRollCount((c) => c + 1);
                }
              }}
              className="group w-full h-full grid grid-cols-2 grid-rows-2 font-mono text-2xl xl:text-[28px] font-medium text-warm-charcoal/75 hover:text-terracotta transition-colors duration-300"
            >
              <span className="flex items-center justify-center border-r border-b border-warm-border/70">
                <OdometerDigit target={yearDigits[0]} startOffset={4} delay={0.35} hoverDelay={0} rollTrigger={yearRollCount} active={heroReady} reducedMotion={prefersReducedMotion} />
              </span>
              <span className="flex items-center justify-center border-b border-warm-border/70">
                <OdometerDigit target={yearDigits[1]} startOffset={5} delay={0.48} hoverDelay={0.08} rollTrigger={yearRollCount} active={heroReady} reducedMotion={prefersReducedMotion} />
              </span>
              <span className="flex items-center justify-center border-r border-warm-border/70">
                <OdometerDigit target={yearDigits[2]} startOffset={7} delay={0.58} hoverDelay={0.16} rollTrigger={yearRollCount} active={heroReady} reducedMotion={prefersReducedMotion} />
              </span>
              <span className="flex items-center justify-center">
                <OdometerDigit target={yearDigits[3]} startOffset={1} delay={0.68} hoverDelay={0.24} rollTrigger={yearRollCount} active={heroReady} reducedMotion={prefersReducedMotion} />
              </span>
            </div>
          );
        }

        case "mumbai":
          return (
            <div className="w-full h-full flex items-end p-4 select-none">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-taupe">
                Mumbai · India
              </span>
            </div>
          );

        case "arrow":
          return (
            <motion.a
              href="#projects"
              aria-label="Jump to project spreads"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) e.preventDefault();
              }}
              whileHover={prefersReducedMotion ? undefined : "hover"}
              className="group w-full h-full flex items-center justify-center text-warm-charcoal hover:bg-butter-yellow hover:text-on-butter-yellow transition-colors duration-200"
            >
              <motion.div
                variants={{
                  hover: {
                    x: -7,
                    y: 7,
                    scale: 1.16,
                    transition: { type: "spring", stiffness: 320, damping: 16 },
                  },
                }}
              >
                <ArrowDownLeft size={38} strokeWidth={1.75} aria-hidden="true" />
              </motion.div>
            </motion.a>
          );

        case "starburst":
          return (
            <motion.div
              whileHover={prefersReducedMotion ? undefined : "hover"}
              className="group w-full h-full flex items-center justify-center"
            >
              <motion.div
                variants={{
                  hover: {
                    scale: 1.28,
                    rotate: 90,
                    transition: { type: "spring", stiffness: 220, damping: 16 },
                  },
                }}
                className="flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 48 48"
                  className="w-9 h-9 text-muted-taupe/70 group-hover:text-terracotta transition-colors duration-200 animate-spin-slow"
                  fill="none"
                  aria-hidden="true"
                >
                  <line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="4" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10" y1="10" x2="38" y2="38" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="38" y1="10" x2="10" y2="38" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </motion.div>
            </motion.div>
          );

        case "quad-1":
        case "quad-2":
        case "quad-3":
        case "quad-4":
          return <CrosshairQuad />;

        default:
          return null;
      }
    };

    return (
      <div
        key={`slot-${slotIdx}`}
        data-hero-slot={slotIdx}
        className={`${heightClass} border-r border-b border-warm-border relative transition-colors duration-200 ${
          isDropTarget ? "bg-terracotta/10 ring-1 ring-inset ring-terracotta/35" : ""
        }`}
      >
        {!isEmpty && (
          <motion.div
            layout
            layoutId={`hero-block-${blockId}`}
            drag={heroReady && !prefersReducedMotion}
            dragSnapToOrigin
            dragElastic={0.14}
            dragMomentum={false}
            whileDrag={{
              scale: 1.05,
              zIndex: 45,
              boxShadow: "0 20px 44px -12px rgba(28, 27, 46, 0.24)",
            }}
            onDragStart={() => {
              didDragRef.current = true;
            }}
            onDrag={(event, info) => {
              const { x, y } = getClientCoords(event, info.point);
              const target = findSlotAtPoint(x, y);
              setDropTargetIdx(target !== null && target !== slotIdx ? target : null);
            }}
            onDragEnd={(event, info) => {
              const { x, y } = getClientCoords(event, info.point);
              const target = findSlotAtPoint(x, y);
              if (target !== null && target !== slotIdx) {
                setDesktopSlots((prev) => {
                  const next = [...prev];
                  const temp = next[slotIdx];
                  next[slotIdx] = next[target];
                  next[target] = temp;
                  return next;
                });
              }
              setDropTargetIdx(null);
              window.setTimeout(() => {
                didDragRef.current = false;
              }, 80);
            }}
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{
              opacity: { duration: 1.0, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 1.0, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] },
              layout: { type: "spring", stiffness: 260, damping: 26 },
            }}
            className="w-full h-full cursor-grab active:cursor-grabbing touch-none bg-warm-cream/40"
          >
            {renderBlockInner()}
          </motion.div>
        )}
      </div>
    );
  };

  useEffect(() => {
    if (
      prefersReducedMotion ||
      (typeof window !== "undefined" &&
        (window as Window & { __sgIntroDone?: boolean }).__sgIntroDone)
    ) {
      setHeroReady(true);
      return;
    }

    const onIntroComplete = () => setHeroReady(true);
    window.addEventListener("sg-intro-complete", onIntroComplete, { once: true });
    const safetyTimer = window.setTimeout(() => setHeroReady(true), 5600);

    return () => {
      window.removeEventListener("sg-intro-complete", onIntroComplete);
      window.clearTimeout(safetyTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!desktopMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDesktopMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [desktopMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    window.__lenis?.stop();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Persistent Architectural Grid Navigation Strip */}
      <div className="h-[60px]" aria-hidden="true" />
      <header className="fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 lg:px-10 pt-3 pb-1 pointer-events-none">
        <div className="mx-auto max-w-[1380px] flex items-stretch justify-between border border-forest-border bg-forest-ink/95 text-on-forest-ink backdrop-blur-md shadow-[0_16px_36px_-12px_rgba(28,27,46,0.32)] pointer-events-auto">
          <div className="flex items-center">
            <a
              href="#"
              aria-label="Shvet Ghare — Home"
              className="inline-flex items-center justify-center px-4 py-2 border-r border-forest-border bg-warm-cream hover:bg-soft-card transition-colors duration-[180ms]"
            >
              <img
                data-navbar-logo
                src="/logo-sg.webp"
                alt="Shvet Ghare logo"
                className={`object-contain mix-blend-multiply select-none transition-opacity duration-300 w-7 h-7 sm:w-8 sm:h-8 ${
                  heroReady ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
            <span className="hidden lg:inline-flex items-center px-4 font-mono text-[10px] tracking-[0.14em] uppercase text-forest-muted">
              Backend &amp; Distributed Systems
            </span>
          </div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex items-stretch"
          >
            <nav
              aria-label="Primary navigation"
              className="flex items-stretch font-mono text-[11px] uppercase tracking-[0.12em] text-on-forest-ink"
            >
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDesktopMenuOpen(false)}
                  className="flex items-center px-4 border-l border-forest-border hover:bg-forest-surface hover:text-butter-yellow transition-colors duration-[180ms]"
                >
                  {link.label}
                </a>
              ))}

              <AnimatePresence initial={false}>
                {desktopMenuOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-stretch overflow-hidden whitespace-nowrap"
                  >
                    {navLinks.slice(2).map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setDesktopMenuOpen(false)}
                        className="flex items-center px-4 border-l border-forest-border hover:bg-forest-surface hover:text-butter-yellow transition-colors duration-[180ms]"
                      >
                        {link.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setDesktopMenuOpen(false);
                        openResumeModal();
                      }}
                      className="flex items-center px-4 border-l border-forest-border uppercase hover:bg-forest-surface hover:text-butter-yellow transition-colors duration-[180ms] cursor-pointer"
                    >
                      Resume
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <a
              href="#contact"
              onClick={() => setDesktopMenuOpen(false)}
              className="flex items-center px-5 border-l border-forest-border bg-terracotta text-on-terracotta hover:bg-terracotta-hover font-mono text-[11px] uppercase tracking-[0.12em] font-medium transition-colors duration-[180ms]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setDesktopMenuOpen((prev) => !prev)}
              aria-label={desktopMenuOpen ? "Hide extra navigation links" : "Show more navigation links"}
              aria-expanded={desktopMenuOpen}
              className="inline-flex items-center justify-center w-11 border-l border-forest-border bg-forest-surface text-on-forest-ink hover:bg-forest-ink hover:text-butter-yellow transition-colors duration-[180ms] cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {desktopMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <X size={15} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <Menu size={15} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center gap-2 px-4 border-l border-forest-border bg-forest-surface text-on-forest-ink hover:text-butter-yellow transition-colors duration-[180ms] cursor-pointer text-xs font-mono uppercase tracking-[0.1em]"
          >
            <span>Menu</span>
            <Menu size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Architectural Mobile / Tablet Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden flex justify-end p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-forest-ink/75 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%", opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.7 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[360px] h-full rounded-[14px] bg-forest-ink text-on-forest-ink border border-forest-border shadow-[0_28px_64px_-16px_rgba(28,27,46,0.55)] flex flex-col justify-between overflow-hidden"
            >
              {/* Top Architectural Header */}
              <div className="flex items-stretch justify-between border-b border-forest-border shrink-0">
                <div className="flex items-center gap-3 px-4 py-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-[8px] bg-warm-cream flex items-center justify-center shrink-0">
                    <img
                      src="/logo-sg.webp"
                      alt=""
                      aria-hidden="true"
                      className="w-6 h-6 object-contain mix-blend-multiply"
                    />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-display text-2xl leading-none text-on-forest-ink truncate">
                      Shvet <em className="italic text-butter-yellow font-normal">Ghare</em>
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-forest-muted mt-1 truncate">
                      Mumbai · India
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-14 border-l border-forest-border bg-forest-surface/70 text-on-forest-ink hover:bg-forest-surface hover:text-butter-yellow flex items-center justify-center transition-colors duration-[180ms] cursor-pointer shrink-0"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Grid-Lined Navigation Cells */}
              <nav className="flex-1 overflow-y-auto flex flex-col divide-y divide-forest-border">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center justify-between px-6 py-4.5 hover:bg-forest-surface transition-colors duration-[180ms]"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-[11px] text-forest-muted group-hover:text-butter-yellow transition-colors">
                        {link.num}
                      </span>
                      <span className="font-display text-[32px] leading-none text-on-forest-ink group-hover:text-butter-yellow transition-colors">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="text-forest-muted group-hover:text-butter-yellow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}

                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openResumeModal();
                  }}
                  className="group flex items-center justify-between px-6 py-4.5 text-left hover:bg-forest-surface transition-colors duration-[180ms] cursor-pointer border-b border-forest-border"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-[11px] text-forest-muted group-hover:text-butter-yellow transition-colors">
                      05
                    </span>
                    <span className="font-display text-[32px] leading-none text-on-forest-ink group-hover:text-butter-yellow transition-colors">
                      Resume
                    </span>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="text-forest-muted group-hover:text-butter-yellow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </motion.button>
              </nav>

              {/* Bottom CTA & Quick Links */}
              <div className="p-5 border-t border-forest-border bg-forest-surface/50 flex flex-col gap-4 shrink-0">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full px-6 py-3 rounded-[9px] bg-terracotta text-on-terracotta font-mono text-xs uppercase tracking-[0.12em] text-center hover:bg-terracotta-hover transition-colors duration-[180ms]"
                >
                  Get in touch
                </a>

                <div className="flex items-center justify-between font-mono text-[11px] text-forest-muted">
                  <div className="flex items-center gap-4">
                    <a
                      href="https://github.com/ShvetGhareWork"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-butter-yellow transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/shvetghare1234"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-butter-yellow transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                  <span>2026</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Hero: 8x4 Interactive Architectural Grid */}
      <section className="relative px-4 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-10 sm:pb-14 bg-warm-cream overflow-hidden">
        {/* Desktop (lg+): 8x4 Interactive Draggable Architectural Grid */}
        <LayoutGroup id="hero-desktop-grid">
          <motion.div
            initial={false}
            animate={
              heroReady
                ? { borderColor: "rgba(228, 226, 235, 1)" }
                : { borderColor: "rgba(228, 226, 235, 0)" }
            }
            transition={{ duration: 1.2, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:grid max-w-[1380px] mx-auto grid-cols-8 border-t border-l"
          >
            {/* ROW 1 (Slots 0..7) */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) =>
              renderDesktopSlot(idx, "h-[136px]")
            )}

            {/* ROW 2 (Slot 8, Shvet Ghare col-span-6, Slot 9) */}
            {renderDesktopSlot(8, "h-[196px] xl:h-[216px]")}

            <motion.div
              initial={false}
              animate={
                heroReady
                  ? { borderColor: "rgba(228, 226, 235, 1)" }
                  : { borderColor: "rgba(228, 226, 235, 0)" }
              }
              transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-6 h-[196px] xl:h-[216px] border-r border-b flex items-center justify-center overflow-hidden px-4"
            >
              <motion.h1
                initial={false}
                animate={heroReady ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 1.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full text-center font-display text-[clamp(96px,10.5vw,164px)] leading-[0.88] tracking-[-0.035em] text-warm-charcoal font-normal whitespace-nowrap select-none"
              >
                Sh<em className="font-editorial italic text-terracotta font-normal">vet</em>{" "}
                Gh<em className="font-editorial italic font-normal">are</em>
              </motion.h1>
            </motion.div>

            {renderDesktopSlot(9, "h-[196px] xl:h-[216px]")}

            {/* ROW 3 (Slots 10..14, Bio col-span-2, Slot 15) */}
            {[10, 11, 12, 13, 14].map((idx) =>
              renderDesktopSlot(idx, "h-[146px]")
            )}

            <motion.div
              initial={false}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-2 h-[146px] border-r border-b border-warm-border px-5 py-3 flex items-center bg-soft-card/65"
            >
              <p className="font-handwriting text-[20px] xl:text-[22px] leading-[1.22] text-warm-charcoal">
                Backend &amp; distributed systems engineer building fault-tolerant backends with Java 21, Spring Boot, Kafka, Redis &amp; k3s.
              </p>
            </motion.div>

            {renderDesktopSlot(15, "h-[146px]")}

            {/* ROW 4 (Slots 16..23) */}
            {[16, 17, 18, 19, 20, 21, 22, 23].map((idx) =>
              renderDesktopSlot(idx, "h-[116px]")
            )}
          </motion.div>
        </LayoutGroup>

        {/* Phone & Tablet (< lg): Clean Responsive Editorial Grid */}
        <motion.div
          initial={false}
          animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden max-w-[760px] mx-auto border-t border-l border-warm-border bg-warm-cream"
        >
          <div className="grid grid-cols-4">
            <div className="h-14 border-r border-b border-warm-border flex items-center justify-center font-mono text-[10px] tracking-[0.14em] uppercase text-muted-taupe col-span-2">
              Mumbai · India
            </div>
            <div className="h-14 border-r border-b border-warm-border flex items-center justify-center font-mono text-xs text-muted-taupe">
              2026
            </div>
            <motion.button
              type="button"
              onClick={openResumeModal}
              aria-label="Open Resume"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="h-14 border-r border-b border-warm-border flex items-center justify-center gap-1.5 text-warm-charcoal hover:bg-soft-card/85 transition-colors cursor-pointer"
            >
              <motion.div
                variants={{
                  hover: { x: -3, y: -3, rotate: -45 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/icons/resume.png"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 object-contain mix-blend-multiply select-none"
                />
              </motion.div>
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
                Resume
              </span>
            </motion.button>

            <div className="col-span-4 border-r border-b border-warm-border px-4 sm:px-6 py-8 sm:py-10 text-center overflow-hidden">
              <h1 className="w-full text-center font-display text-[clamp(48px,13vw,96px)] leading-[0.92] tracking-[-0.03em] text-warm-charcoal font-normal">
                Sh<em className="font-editorial italic text-terracotta font-normal">vet</em>{" "}
                Gh<em className="font-editorial italic font-normal">are</em>
              </h1>
            </div>

            <div className="col-span-4 border-r border-b border-warm-border p-5 sm:p-6 bg-soft-card/65 flex flex-col gap-4">
              <p className="font-handwriting text-[21px] sm:text-[23px] leading-[1.28] text-warm-charcoal">
                Backend &amp; distributed systems engineer building fault-tolerant backends with Java 21, Spring Boot, Apache Kafka, Redis, and Kubernetes.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openResumeModal}
                  className="px-5 py-2.5 rounded-full bg-terracotta text-on-terracotta font-mono text-xs uppercase tracking-[0.1em] hover:bg-terracotta-hover transition-colors cursor-pointer"
                >
                  Resume
                </button>
              </div>
            </div>

            <motion.a
              href="https://github.com/ShvetGhareWork"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group h-16 border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors"
            >
              <motion.div
                variants={{
                  hover: { x: -4, y: -4, rotate: -45 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/icons/github.jpg"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/shvetghare1234"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group h-16 border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors"
            >
              <motion.div
                variants={{
                  hover: { x: -4, y: -4, rotate: -45 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/icons/linkedin.png"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </motion.a>
            <motion.a
              href="#contact"
              aria-label="Contact"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group h-16 border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors"
            >
              <motion.div
                variants={{
                  hover: { x: -4, y: -4, rotate: -45 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/icons/gmail.png"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </motion.a>
            <motion.a
              href="#projects"
              aria-label="Jump to spreads"
              whileHover={prefersReducedMotion ? undefined : "hover"}
              whileTap={prefersReducedMotion ? undefined : "tap"}
              className="group h-16 border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-butter-yellow transition-colors"
            >
              <motion.div
                variants={{
                  hover: { x: -3, y: 3, scale: 1.15 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 320, damping: 16 }}
              >
                <ArrowDownLeft size={20} />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>
      </section>

      <DinoGameModal open={dinoOpen} onClose={() => setDinoOpen(false)} />
    </>
  );
}
