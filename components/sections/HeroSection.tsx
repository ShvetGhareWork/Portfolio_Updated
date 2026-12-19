"use client";

import { useState } from "react";
import { ArrowDown, Mail, Menu, X } from "lucide-react";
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

export default function HeroSection() {
  const { openResumeModal } = useResumeModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Solid Warm Cream Editorial Masthead */}
      <header className="sticky top-0 z-30 px-5 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-4 sm:pb-5 border-b border-warm-border bg-soft-card">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
            <a href="#" className="font-display text-[22px] sm:text-[26px] leading-none tracking-[-0.3px] text-warm-charcoal shrink-0">
              Shvet Ghare
            </a>
            <span className="font-mono text-xs text-muted-taupe hidden md:inline truncate">
              Backend &amp; distributed systems
            </span>
          </div>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-[15px] font-medium text-warm-charcoal">
            <a
              href="#about"
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              Profile
            </a>
            <a
              href="#projects"
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              Spreads
            </a>
            <a
              href="#experience"
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              Index
            </a>
            <button
              type="button"
              onClick={openResumeModal}
              className="hover:text-terracotta transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer"
            >
              Resume
            </button>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full bg-terracotta text-on-terracotta hover:bg-terracotta-hover transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-border bg-warm-cream text-warm-charcoal cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden max-w-[1200px] mx-auto pt-4 mt-4 border-t border-warm-border flex flex-col gap-2 text-[15px] font-medium"
          >
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-terracotta">
              Profile
            </a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-terracotta">
              Spreads
            </a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-terracotta">
              Experience
            </a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-terracotta">
              Index
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openResumeModal();
              }}
              className="py-2 text-left hover:text-terracotta cursor-pointer"
            >
              Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 px-5 py-2.5 rounded-full bg-terracotta text-on-terracotta text-center"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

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
            <h1 className="font-display text-[48px] leading-[48px] sm:text-[80px] sm:leading-[78px] lg:text-[112px] lg:leading-[104px] tracking-[-1.6px] sm:tracking-[-2.2px] text-warm-charcoal font-normal">
              Shvet <em className="italic text-terracotta">Ghare</em>
            </h1>
            <div className="max-w-xl pt-5 sm:pt-6 border-t border-warm-border flex flex-col gap-5 sm:gap-6">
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
            </div>
          </div>

          {/* Rotating Craft Badge */}
          <div className="col-span-12 lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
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
          </div>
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
