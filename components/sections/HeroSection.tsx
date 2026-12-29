"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useResumeModal } from "@/components/ResumeModalProvider";

function CrosshairQuad() {
  return (
    <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`group/plus flex items-center justify-center text-muted-taupe/45 font-mono text-sm select-none transition-colors duration-200 hover:bg-soft-card/70 ${
            i % 2 === 0 ? "border-r border-warm-border/70" : ""
          } ${i < 2 ? "border-b border-warm-border/70" : ""}`}
        >
          <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/plus:rotate-90 group-hover/plus:scale-125 group-hover/plus:text-terracotta">
            +
          </span>
        </div>
      ))}
    </div>
  );
}

const ODOMETER_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function OdometerDigit({
  target,
  startOffset = 4,
  delay = 0.35,
  active,
  reducedMotion,
}: {
  target: number;
  startOffset?: number;
  delay?: number;
  active: boolean;
  reducedMotion: boolean | null;
}) {
  const initialY = `-${startOffset * 10}%`;
  const targetY = `-${target * 10}%`;

  return (
    <span className="inline-block h-[1.35em] leading-[1.35em] overflow-hidden align-middle select-none">
      <motion.span
        initial={false}
        animate={
          reducedMotion
            ? { y: targetY }
            : active
              ? { y: targetY }
              : { y: initialY }
        }
        transition={{
          duration: 1.9,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex flex-col items-center"
      >
        {ODOMETER_DIGITS.map((digit) => (
          <span
            key={digit}
            className="h-[1.35em] leading-[1.35em] flex items-center justify-center"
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

export default function HeroSection() {
  const { openResumeModal } = useResumeModal();
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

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
      {/* Persistent Scroll-Aware Glassmorphic Editorial Navigation */}
      <div className="h-[64px]" aria-hidden="true" />
      <header className="fixed top-0 left-0 right-0 z-30 px-4 sm:px-6 pt-3 pb-1 pointer-events-none">
        <div
          className={`mx-auto w-full flex items-center justify-between gap-4 rounded-[14px] border border-warm-charcoal/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.68)_0%,rgba(248,247,244,0.46)_100%)] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_10px_32px_-12px_rgba(28,27,46,0.16),inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(28,27,46,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto px-3.5 sm:px-4 py-1.5 ${
            desktopMenuOpen ? "md:max-w-[920px]" : "md:max-w-[740px]"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#"
              aria-label="Shvet Ghare — Home"
              className="inline-flex items-center shrink-0 rounded-[9px]"
            >
              <img
                data-navbar-logo
                src="/logo-sg.webp"
                alt="Shvet Ghare logo"
                className={`object-contain mix-blend-multiply select-none transition-all duration-300 w-8 h-8 ${
                  heroReady ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
            <span className="hidden sm:block h-4 w-px bg-warm-charcoal/12 shrink-0" aria-hidden="true" />
            <motion.span
              initial={false}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] tracking-[0.04em] text-muted-taupe hidden sm:inline whitespace-nowrap truncate"
            >
              Shvet Ghare · 2026
            </motion.span>
          </div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex items-center gap-4"
          >
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-5 text-[13.5px] font-medium text-warm-charcoal whitespace-nowrap"
            >
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDesktopMenuOpen(false)}
                  className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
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
                    className="flex items-center gap-5 overflow-hidden whitespace-nowrap"
                  >
                    {navLinks.slice(2).map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setDesktopMenuOpen(false)}
                        className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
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
                      className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer"
                    >
                      Resume
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <span className="h-4 w-px bg-warm-charcoal/12 shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                onClick={() => setDesktopMenuOpen(false)}
                className="rounded-[9px] bg-terracotta text-on-terracotta hover:bg-terracotta-hover font-medium px-3.5 py-1.5 text-[13px] transition-all duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
              >
                Contact
              </a>

              <button
                type="button"
                onClick={() => setDesktopMenuOpen((prev) => !prev)}
                aria-label={desktopMenuOpen ? "Hide extra navigation links" : "Show more navigation links"}
                aria-expanded={desktopMenuOpen}
                className="inline-flex items-center justify-center w-8 h-8 rounded-[9px] border border-warm-charcoal/12 bg-white/55 text-warm-charcoal hover:border-terracotta hover:text-terracotta transition-colors duration-[180ms] cursor-pointer"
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
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center gap-2 rounded-[9px] border border-warm-charcoal/12 bg-white/60 text-warm-charcoal hover:border-terracotta transition-colors duration-[180ms] cursor-pointer px-3 py-1.5 text-xs font-mono"
          >
            <span>Menu</span>
            <Menu size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Modern Mobile / Tablet Slide-Over Editorial Drawer */}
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
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-forest-ink/65"
            />

            <motion.aside
              initial={{ x: "100%", opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.6 }}
              transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 w-full max-w-[360px] h-full rounded-[24px] bg-soft-card text-warm-charcoal border border-warm-border shadow-[0_24px_56px_-16px_rgba(31,42,36,0.35)] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-warm-border">
                  <div className="flex flex-col">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-taupe">
                      Index
                    </span>
                    <span className="font-display text-2xl text-warm-charcoal">
                      Shvet Ghare
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal hover:border-terracotta hover:text-terracotta flex items-center justify-center transition-colors duration-[180ms] cursor-pointer"
                  >
                    <X size={17} />
                  </button>
                </div>

                <nav className="flex flex-col divide-y divide-warm-border/70 mt-4">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.04, duration: 0.22, ease: [0.2, 0, 0, 1] }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex items-center justify-between py-4"
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs text-muted-taupe group-hover:text-terracotta transition-colors">
                          {link.num}
                        </span>
                        <span className="font-display text-[30px] leading-none text-warm-charcoal group-hover:text-terracotta transition-colors">
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={17}
                        className="text-muted-taupe group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </motion.a>
                  ))}

                  <motion.button
                    type="button"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.22, ease: [0.2, 0, 0, 1] }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openResumeModal();
                    }}
                    className="group flex items-center justify-between py-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-muted-taupe group-hover:text-terracotta transition-colors">
                        05
                      </span>
                      <span className="font-display text-[30px] leading-none text-warm-charcoal group-hover:text-terracotta transition-colors">
                        Resume
                      </span>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="text-muted-taupe group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </motion.button>
                </nav>
              </div>

              <div className="pt-6 border-t border-warm-border flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full px-6 py-3.5 rounded-full bg-terracotta text-on-terracotta font-medium text-[15px] text-center hover:bg-terracotta-hover transition-colors duration-[180ms]"
                >
                  Get in touch
                </a>
                <p className="font-mono text-[11px] text-muted-taupe text-center">
                  Mumbai · Backend &amp; distributed systems
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Hero: 8x4 Interactive Architectural Grid */}
      <section className="relative px-4 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-10 sm:pb-14 bg-warm-cream overflow-hidden">
        {/* Desktop (lg+): 8x4 Architectural Grid */}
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
          {/* ROW 1 */}
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="h-[136px] border-r border-b border-warm-border"
          />

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.05, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[136px] border-r border-b border-warm-border flex items-center justify-center cursor-crosshair"
          >
            <motion.div
              variants={{
                hover: { rotate: 90, scale: 1.3 },
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative w-7 h-7 flex items-center justify-center"
            >
              <span className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-muted-taupe/70 group-hover:border-terracotta transition-colors duration-200" />
              <span className="w-1 h-1 rounded-full bg-terracotta opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200" />
            </motion.div>
          </motion.div>

          <motion.a
            href="https://github.com/ShvetGhareWork"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[136px] border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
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
                className="w-12 h-12 object-contain mix-blend-multiply select-none"
              />
            </motion.div>
          </motion.a>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="h-[136px] border-r border-b border-warm-border"
          >
            <CrosshairQuad />
          </motion.div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-[136px] border-r border-b border-warm-border"
          />
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="h-[136px] border-r border-b border-warm-border"
          />

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-[136px] border-r border-b border-warm-border grid grid-cols-2 grid-rows-2 font-mono text-sm text-muted-taupe/80"
          >
            <span className="flex items-center justify-center border-r border-b border-warm-border/70">
              <OdometerDigit target={2} startOffset={4} delay={0.35} active={heroReady} reducedMotion={prefersReducedMotion} />
            </span>
            <span className="flex items-center justify-center border-b border-warm-border/70">
              <OdometerDigit target={0} startOffset={5} delay={0.48} active={heroReady} reducedMotion={prefersReducedMotion} />
            </span>
            <span className="flex items-center justify-center border-r border-warm-border/70">
              <OdometerDigit target={2} startOffset={7} delay={0.58} active={heroReady} reducedMotion={prefersReducedMotion} />
            </span>
            <span className="flex items-center justify-center">
              <OdometerDigit target={6} startOffset={1} delay={0.68} active={heroReady} reducedMotion={prefersReducedMotion} />
            </span>
          </motion.div>

          <motion.button
            type="button"
            onClick={openResumeModal}
            aria-label="Open Resume"
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : "tap"}
            className="group h-[136px] border-r border-b border-warm-border flex flex-col items-center justify-center gap-2 text-warm-charcoal hover:bg-terracotta hover:text-on-terracotta transition-colors duration-200 cursor-pointer"
          >
            <motion.div
              variants={{
                hover: {
                  y: -4,
                  scale: 1.18,
                  rotate: [0, -8, 6, 0],
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
                tap: { scale: 0.92 },
              }}
            >
              <FileText size={20} strokeWidth={1.6} aria-hidden="true" />
            </motion.div>
            <motion.span
              variants={{
                hover: { y: 1, letterSpacing: "0.24em" },
              }}
              transition={{ duration: 0.2 }}
              className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-75 group-hover:opacity-100 [writing-mode:vertical-rl] rotate-180"
            >
              Resume
            </motion.span>
          </motion.button>

          {/* ROW 2 */}
          <motion.a
            href="https://www.linkedin.com/in/shvetghare1234"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[196px] xl:h-[216px] border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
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
                className="w-12 h-12 object-contain mix-blend-multiply select-none"
              />
            </motion.div>
          </motion.a>

          <motion.div
            initial={false}
            animate={heroReady ? { borderColor: "rgba(228, 226, 235, 1)" } : { borderColor: "rgba(228, 226, 235, 0)" }}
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

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="h-[196px] xl:h-[216px] border-r border-b border-warm-border"
          >
            <CrosshairQuad />
          </motion.div>

          {/* ROW 3 */}
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
            className="h-[146px] border-r border-b border-warm-border"
          >
            <CrosshairQuad />
          </motion.div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="h-[146px] border-r border-b border-warm-border flex items-end p-4"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-taupe">
              Mumbai · India
            </span>
          </motion.div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="h-[146px] border-r border-b border-warm-border"
          />
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.08, ease: [0.22, 1, 0.36, 1] }}
            className="h-[146px] border-r border-b border-warm-border"
          />

          <motion.a
            href="#contact"
            aria-label="Contact Shvet Ghare"
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[146px] border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-soft-card/85 transition-colors duration-200"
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
                className="w-12 h-12 object-contain mix-blend-multiply select-none"
              />
            </motion.div>
          </motion.a>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-2 h-[146px] border-r border-b border-warm-border px-5 py-4 flex items-center bg-soft-card/65"
          >
            <p className="text-[13px] xl:text-[14px] leading-[1.5] text-warm-charcoal">
              Backend &amp; distributed systems engineer building fault-tolerant backends with Java 21, Spring Boot, Kafka, Redis &amp; k3s.
            </p>
          </motion.div>

          <motion.a
            href="#projects"
            aria-label="Jump to project spreads"
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[146px] border-r border-b border-warm-border flex items-center justify-center text-warm-charcoal hover:bg-butter-yellow hover:text-on-butter-yellow transition-colors duration-200"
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

          {/* ROW 4 */}
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : "hover"}
            className="group h-[116px] border-r border-b border-warm-border flex items-center justify-center cursor-pointer"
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

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.18, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.22, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.05, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          >
            <CrosshairQuad />
          </motion.div>

          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.32, ease: [0.22, 1, 0.36, 1] }}
            className="h-[116px] border-r border-b border-warm-border"
          />
        </motion.div>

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
              className="h-14 border-r border-b border-warm-border flex items-center justify-center gap-1.5 text-warm-charcoal hover:bg-terracotta hover:text-on-terracotta transition-colors cursor-pointer"
            >
              <motion.div
                variants={{
                  hover: { y: -2, scale: 1.15, rotate: -6 },
                  tap: { scale: 0.92 },
                }}
                transition={{ type: "spring", stiffness: 320, damping: 16 }}
              >
                <FileText size={13} aria-hidden="true" />
              </motion.div>
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
                Resume
              </span>
            </motion.button>

            <div className="col-span-4 border-r border-b border-warm-border px-4 sm:px-6 py-8 sm:py-10 text-center overflow-hidden">
              <h1 className="w-full text-center font-display text-[clamp(56px,13vw,96px)] leading-[0.92] tracking-[-0.03em] text-warm-charcoal font-normal">
                Sh<em className="font-editorial italic text-terracotta font-normal">vet</em>{" "}
                Gh<em className="font-editorial italic font-normal">are</em>
              </h1>
            </div>

            <div className="col-span-4 border-r border-b border-warm-border p-5 sm:p-6 bg-soft-card/65 flex flex-col gap-4">
              <p className="text-[15px] sm:text-[16px] leading-[24px] text-warm-charcoal">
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
    </>
  );
}
