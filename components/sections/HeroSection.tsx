"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useResumeModal } from "@/components/ResumeModalProvider";

const techItems = [
  "Java 21",
  "Spring Boot",
  "Apache Kafka",
  "Redis Lua",
  "Kubernetes",
  "Docker",
  "PostgreSQL",
  "AWS",
];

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
      {/* Persistent Scroll-Aware Editorial Navigation */}
      <div className="h-[64px]" aria-hidden="true" />
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          isScrolled ? "px-4 sm:px-6 pt-3 pb-1 pointer-events-none" : "px-5 sm:px-8 lg:px-12 py-3.5 border-b border-warm-border bg-soft-card"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] pointer-events-auto ${
            isScrolled
              ? "max-w-[880px] rounded-full bg-soft-card border border-warm-border px-4 sm:px-6 py-2 shadow-[0_14px_34px_-12px_rgba(43,38,34,0.16)]"
              : "max-w-[1200px]"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#"
              aria-label="Shvet Ghare — Home"
              className="inline-flex items-center shrink-0 rounded-full"
            >
              <img
                data-navbar-logo
                src="/logo-sg.webp"
                alt="Shvet Ghare logo"
                className={`object-contain mix-blend-multiply transition-all duration-300 select-none ${
                  heroReady ? "opacity-100" : "opacity-0"
                } ${
                  isScrolled ? "w-8 h-8 sm:w-9 sm:h-9" : "w-10 h-10 sm:w-11 sm:h-11"
                }`}
              />
            </a>
            {!isScrolled && (
              <motion.span
                initial={false}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs text-muted-taupe hidden md:inline truncate"
              >
                Backend &amp; distributed systems
              </motion.span>
            )}
          </div>

          <motion.nav
            aria-label="Primary navigation"
            initial={false}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden md:flex items-center font-medium text-warm-charcoal transition-all duration-200 ${
              isScrolled ? "gap-5 text-[14px]" : "gap-7 text-[15px]"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openResumeModal}
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer"
            >
              Resume
            </button>
            <a
              href="#contact"
              className={`rounded-full bg-terracotta text-on-terracotta hover:bg-terracotta-hover transition-all duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                isScrolled ? "px-4 py-1.5 text-[13px]" : "px-5 py-2 text-[14px]"
              }`}
            >
              Contact
            </a>
          </motion.nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex items-center gap-2 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal hover:border-terracotta transition-colors duration-[180ms] cursor-pointer ${
              isScrolled ? "px-3 py-1.5 text-xs font-mono" : "px-3.5 py-2 text-xs font-mono"
            }`}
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

      {/* Hero: Editorial cover with subtle terracotta system-map motif */}
      <section className="relative px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-warm-cream">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1440 620"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M80 180 C 260 180, 310 100, 490 100 L 780 100 C 910 100, 960 200, 1100 200 L 1360 200"
            stroke="#C2562F"
            strokeWidth="1.25"
            strokeDasharray="5 5"
          />
          <path
            d="M120 430 L 380 430 C 500 430, 560 320, 700 320 L 960 320 C 1080 320, 1160 450, 1340 450"
            stroke="#C2562F"
            strokeWidth="1.25"
          />
          <circle cx="490" cy="100" r="5" fill="#C2562F" />
          <circle cx="700" cy="320" r="5" fill="#C2562F" />
          <circle cx="1100" cy="200" r="4.5" fill="#F6F0E6" stroke="#C2562F" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-12 gap-8 sm:gap-10 items-end">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            <p className="font-mono text-[13px] leading-[18px] text-muted-taupe">
              
            </p>
            <motion.h1
              initial={false}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[48px] leading-[48px] sm:text-[80px] sm:leading-[78px] lg:text-[112px] lg:leading-[104px] tracking-[-1.6px] sm:tracking-[-2.2px] text-warm-charcoal font-normal"
            >
              Shvet <em className="italic text-terracotta">Ghare</em>
            </motion.h1>
            <motion.div
              initial={false}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl pt-5 sm:pt-6 border-t border-warm-border flex flex-col gap-5 sm:gap-6"
            >
              <p className="text-[16px] leading-[26px] sm:text-[18px] sm:leading-[28px] text-warm-charcoal">
                Final-year Computer Engineering student building distributed, concurrent, and fault-tolerant backend systems using Java 21, Spring Boot, Apache Kafka, Redis, and Kubernetes.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-terracotta text-on-terracotta font-medium text-[14px] sm:text-[15px] hover:bg-terracotta-hover transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <span>Read project spreads</span>
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-warm-border bg-soft-card text-warm-charcoal font-medium text-[14px] sm:text-[15px] hover:border-warm-charcoal transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Get in touch</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Rotating Craft Badge */}
          <motion.div
            initial={false}
            animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-4 flex flex-col items-start lg:items-end justify-end"
          >
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-soft-card border border-warm-border shadow-[0_12px_32px_-12px_rgba(43,38,34,0.08)] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 animate-spin-slow" aria-label="Code · Systems · Craft">
                <defs>
                  <path
                    id="badgeCirclePath"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text fill="#2B2622" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.6">
                  <textPath href="#badgeCirclePath" startOffset="0%">
                    Code · Systems · Craft ·{" "}
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-3 h-3 rounded-full bg-terracotta" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Butter Yellow Tech Stack Marquee Band */}
      <section
        aria-label="Core technologies"
        className="bg-butter-yellow text-on-butter-yellow border-y border-warm-border py-4 sm:py-5 overflow-hidden"
      >
        <div className="animate-marquee items-center gap-6 sm:gap-10">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 sm:gap-10 shrink-0 pr-6 sm:pr-10" aria-hidden={dup === 1}>
              {techItems.map((tech) => (
                <div key={`${dup}-${tech}`} className="flex items-center gap-6 sm:gap-10">
                  <span className="font-display text-[24px] leading-[30px] sm:text-[28px] sm:leading-[34px] lg:text-[32px] lg:leading-[38px] text-on-butter-yellow">
                    {tech}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-terracotta shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
