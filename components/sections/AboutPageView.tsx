"use client";

import { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CURTAIN_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

function MaskedLine({
  children,
  delay = 0,
  show,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  show: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={false}
        animate={
          prefersReducedMotion || show
            ? { y: "0%", opacity: 1 }
            : { y: "110%", opacity: 0 }
        }
        transition={{ duration: 0.85, delay, ease: EASE }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function AboutPageView() {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [stampVisible, setStampVisible] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const stampX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.6 });
  const stampY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.6 });

  const show = Boolean(prefersReducedMotion || revealed);

  return (
    <section className="relative border-b border-warm-border bg-warm-cream text-warm-charcoal overflow-hidden">
      {/* Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 lg:grid-cols-6"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border-r border-warm-border/55 h-full" />
        ))}
      </div>

      {/* Part 1: Asymmetrical Editorial Typographic Spread */}
      <motion.div
        onViewportEnter={() => setRevealed(true)}
        viewport={{ once: true, amount: 0.1 }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const localX = e.clientX - rect.left;
          const localY = e.clientY - rect.top;
          const relX = localX / rect.width;
          const relY = localY / rect.height;

          rawX.set(localX - 28);
          rawY.set(localY - 28);
          setStampVisible(
            relX > 0.34 && relX < 0.7 && relY > 0.22 && relY < 0.72
          );
        }}
        onMouseLeave={() => setStampVisible(false)}
        className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-14 sm:pb-20"
      >
        <div className="mb-8 sm:mb-10 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-taupe">00 / Profile</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-taupe">
            Mumbai · India
          </span>
        </div>

        {/* Desktop & Tablet Asymmetrical Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-6 items-start">
          {/* Top-Left Staggered Masked Display Headline */}
          <div className="md:col-span-7 lg:col-span-6 pt-2 sm:pt-6">
            <h1 className="font-display text-[40px] sm:text-[56px] lg:text-[72px] leading-[1.06] tracking-[-1.2px] text-warm-charcoal font-normal">
              <MaskedLine show={show} delay={0.05}>
                Backend &amp;
              </MaskedLine>
              <MaskedLine
                show={show}
                delay={0.16}
                className="pl-8 sm:pl-16 lg:pl-20"
              >
                distributed
              </MaskedLine>
              <MaskedLine
                show={show}
                delay={0.27}
                className="pl-8 sm:pl-16 lg:pl-20"
              >
                systems engineer
              </MaskedLine>
            </h1>
          </div>

          {/* Top-Right Portrait Plate (Curtain Wipe 1 — after text rises) */}
          <div className="md:col-span-4 md:col-start-9 flex justify-start md:justify-end">
            <motion.div
              initial={false}
              animate={
                show
                  ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
                  : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
              }
              transition={{ duration: 1.3, delay: 0.65, ease: CURTAIN_EASE }}
              className="w-44 sm:w-52 lg:w-64 aspect-[4/5] rounded-[4px] overflow-hidden border border-warm-border bg-soft-card shadow-[0_16px_40px_-16px_rgba(43,38,34,0.18)]"
            >
              <img
                src="/images/hero-profile.jpg"
                alt="Shvet Ghare portrait"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
          </div>

          {/* Bottom-Left Workspace / Secondary Plate (Curtain Wipe 2) */}
          <div className="md:col-span-5 order-4 md:order-3 self-end pt-2 md:pt-8">
            <motion.div
              initial={false}
              animate={
                show
                  ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
                  : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
              }
              transition={{ duration: 1.65, delay: 0.95, ease: CURTAIN_EASE }}
              className="w-full max-w-[340px] aspect-[16/10] rounded-[4px] overflow-hidden border border-warm-border bg-soft-card shadow-[0_16px_40px_-16px_rgba(43,38,34,0.16)]"
            >
              <img
                src="/images/hero-profile1.jpg"
                alt="Shvet Ghare engineering workspace"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </div>

          {/* Middle-Right & Bottom-Center Masked Editorial Phrases */}
          <div className="md:col-span-7 md:col-start-6 order-3 md:order-4 flex flex-col gap-6 sm:gap-10 pt-2 md:pt-4">
            <div className="md:text-right">
              <p className="font-display text-[34px] sm:text-[48px] lg:text-[58px] leading-[1.08] tracking-[-0.8px] text-warm-charcoal font-normal">
                <MaskedLine show={show} delay={0.34}>
                  specialised
                </MaskedLine>
                <MaskedLine show={show} delay={0.44} className="pr-4 sm:pr-10">
                  in
                </MaskedLine>
              </p>
            </div>

            <div className="md:pl-4 lg:pl-10">
              <p className="font-editorial italic font-medium text-[42px] sm:text-[58px] lg:text-[68px] leading-[1.08] tracking-[-0.5px] text-terracotta">
                <MaskedLine show={show} delay={0.52}>
                  fault-tolerant
                </MaskedLine>
                <MaskedLine show={show} delay={0.62} className="pl-8 sm:pl-16">
                  architectures
                </MaskedLine>
              </p>
            </div>
          </div>
        </div>

        {/* Cursor-Following Framed Stamp Easter Egg */}
        <motion.div
          aria-hidden="true"
          style={{ x: stampX, y: stampY }}
          initial={false}
          animate={
            stampVisible && !prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.72 }
          }
          transition={{ duration: 0.25, ease: CURTAIN_EASE }}
          className="hidden lg:flex pointer-events-none absolute top-0 left-0 w-14 h-14 rounded-[4px] border border-warm-border bg-soft-card shadow-[0_12px_28px_-10px_rgba(43,38,34,0.22)] items-center justify-center p-2 z-20"
        >
          <img
            src="/logo-sg.webp"
            alt=""
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </motion.div>
      </motion.div>

      {/* Part 2: Editorial Bio & Standing Metadata */}
      <div className="relative z-10 border-t border-warm-border bg-soft-card/70 px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-5">
            <p className="text-[16px] leading-[26px] sm:text-[18px] sm:leading-[28px] text-warm-charcoal">
              I focus on the parts of software engineers only notice when they fail: atomic seat locks, multi-broker event pipelines, and self-healing services. At Universal College of Engineering, I balance systems engineering with leading hackathon teams and serving as Cultural Secretary on the student council.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Degree</p>
              <p className="font-display text-xl sm:text-2xl text-warm-charcoal">
                B.E. Computer Engineering
              </p>
              <p className="font-mono text-xs text-muted-taupe mt-1">
                Aug 2023 – Present
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Standing</p>
              <p className="font-display text-2xl sm:text-3xl text-warm-charcoal tabular-nums">
                9.34 / 10
              </p>
              <p className="font-mono text-xs text-muted-taupe mt-1">
                Cumulative GPA
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Hackathons</p>
              <p className="font-display text-xl sm:text-2xl text-warm-charcoal">
                1st place · 5th place
              </p>
              <p className="font-mono text-xs text-muted-taupe mt-1">
                Code Automata · Nexthack
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Leadership</p>
              <p className="font-display text-xl sm:text-2xl text-warm-charcoal">
                Cultural Secretary
              </p>
              <p className="font-mono text-xs text-muted-taupe mt-1">
                College Student Council
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
