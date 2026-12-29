"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";

const CARD_ACCENTS = [
  "#1C1B2E", // Deep Ink Indigo
  "#3B3FB6", // Porcelain Indigo Accent
  "#2A2B4C", // Slate Indigo
  "#2E315E", // Midnight Indigo
  "#3C334D", // Plum Slate
];

function toRoman(num: number): string {
  const numerals: Array<[number, string]> = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = num;
  let out = "";
  for (const [val, sym] of numerals) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out || String(num);
}

function getFanGeometry(index: number, total: number) {
  if (total <= 1) return { rotate: 0, yOffset: 0 };
  const mid = (total - 1) / 2;
  const delta = index - mid;
  const maxAngle = total >= 4 ? 4.2 : 2.8;
  const step = maxAngle / Math.max(1, mid);
  return {
    rotate: Number((delta * step).toFixed(2)),
    yOffset: Math.round(Math.abs(delta) * 7),
  };
}

function FannedCard({
  project,
  index,
  total,
  isActive,
  hasAnyActive,
  onHoverStart,
  onHoverEnd,
  onSelect,
  onMobileActivate,
  ctaLabel,
  mode,
}: {
  project: Project;
  index: number;
  total: number;
  isActive: boolean;
  hasAnyActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: (project: Project) => void;
  onMobileActivate: () => void;
  ctaLabel: string;
  mode: "desktop" | "tablet" | "mobile";
}) {
  const prefersReducedMotion = useReducedMotion();
  const accentBg = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const { rotate, yOffset } = getFanGeometry(index, total);
  const effectiveRotate =
    prefersReducedMotion || mode === "mobile"
      ? 0
      : mode === "tablet"
      ? rotate * 0.45
      : rotate;
  const effectiveY =
    prefersReducedMotion || mode === "mobile" ? 0 : yOffset;
  const externalUrl = project.liveUrl || project.href;

  const mid = (total - 1) / 2;
  const dealOffsetX =
    prefersReducedMotion || mode !== "desktop" ? 0 : Math.round((mid - index) * 95);
  const dealInitialY = prefersReducedMotion ? 0 : 42 + Math.abs(index - mid) * 10;
  const dealInitialRotate = prefersReducedMotion
    ? 0
    : mode === "desktop"
    ? (mid - index) * -2.5
    : (index % 2 === 0 ? -3 : 3);

  return (
    <motion.div
      initial={{
        opacity: prefersReducedMotion ? 1 : 0,
        x: dealOffsetX,
        y: dealInitialY,
        rotate: dealInitialRotate,
        scale: prefersReducedMotion ? 1 : 0.92,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 22,
        mass: 0.9,
        delay: prefersReducedMotion ? 0 : index * 0.08,
      }}
      style={{ zIndex: isActive ? 30 : 10 + index }}
      className={
        mode === "mobile"
          ? "w-[78vw] max-w-[300px] shrink-0 snap-center"
          : mode === "tablet"
          ? "w-full"
          : total >= 4
          ? "w-[260px] xl:w-[275px] shrink-0 -mx-2"
          : "w-[285px] xl:w-[300px] shrink-0"
      }
    >
      <motion.article
        onMouseEnter={mode !== "mobile" ? onHoverStart : undefined}
        onMouseLeave={mode !== "mobile" ? onHoverEnd : undefined}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        animate={{
          rotate: isActive ? 0 : effectiveRotate,
          y: isActive ? (prefersReducedMotion ? 0 : -16) : effectiveY,
          scale: isActive ? (prefersReducedMotion ? 1 : 1.04) : 1,
          opacity: hasAnyActive && !isActive && mode === "desktop" ? 0.9 : 1,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        style={{
          backgroundColor: isActive ? accentBg : "#FFFFFF",
        }}
        className={`relative w-full flex flex-col justify-between rounded-[22px] border p-5 select-none transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          isActive
            ? "border-transparent text-[#F8F7F4] shadow-[0_24px_48px_-14px_rgba(28,27,46,0.32)]"
            : "border-warm-border text-warm-charcoal shadow-[0_14px_34px_-14px_rgba(28,27,46,0.12)]"
        } ${
          mode === "mobile"
            ? "min-h-[390px]"
            : mode === "tablet"
            ? "min-h-[400px]"
            : total >= 4
            ? "min-h-[410px]"
            : "min-h-[415px]"
        }`}
      >
      {/* Inner Editorial Hairline Frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 rounded-[15px] border transition-colors duration-300 ${
          isActive ? "border-white/20" : "border-warm-border/90"
        }`}
      />

      {/* Subtle Geometric Watermark */}
      <svg
        viewBox="0 0 160 160"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-14 mx-auto w-44 h-44 transition-opacity duration-300 ${
          isActive ? "opacity-20" : "opacity-10"
        }`}
        fill="none"
      >
        <circle
          cx="80"
          cy="80"
          r="58"
          stroke={isActive ? "#F3D98B" : "#7A7168"}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx="80"
          cy="80"
          r="38"
          stroke={isActive ? "#F6F0E6" : "#7A7168"}
          strokeWidth="0.8"
        />
      </svg>

      {/* Top Corner Metadata */}
      <div className="relative z-10 flex items-baseline justify-between gap-2 px-1">
        <span
          className={`font-editorial italic font-medium text-2xl leading-none transition-colors duration-300 ${
            isActive ? "text-butter-yellow" : "text-warm-charcoal"
          }`}
        >
          {toRoman(index + 1)}
        </span>
        <span
          className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-300 ${
            isActive ? "text-white/75" : "text-muted-taupe"
          }`}
        >
          {project.category}
        </span>
      </div>

      {/* Center Artwork Plate */}
      <button
        type="button"
        onClick={() => {
          if (mode === "mobile" && !isActive) {
            onMobileActivate();
            return;
          }
          onSelect(project);
        }}
        aria-label={`Inspect ${project.title}`}
        className="relative z-10 my-3 w-full h-44 sm:h-48 rounded-[14px] overflow-hidden border border-black/10 bg-warm-cream cursor-pointer text-left"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className={`w-full h-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${
              isActive
                ? "grayscale-0 opacity-100 scale-[1.03]"
                : "grayscale contrast-105 opacity-85 scale-100"
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-warm-cream text-warm-charcoal font-display italic text-2xl">
            {project.title}
          </div>
        )}
      </button>

      {/* Bottom Title & Reveal CTA */}
      <div className="relative z-10 flex flex-col items-center text-center gap-1.5 px-1 pb-1">
        <h3
          className={`font-editorial font-medium text-[27px] leading-[31px] tracking-[-0.01em] transition-colors duration-300 ${
            isActive ? "text-[#FFFFFF]" : "text-warm-charcoal"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`font-mono text-[11px] line-clamp-1 transition-colors duration-300 ${
            isActive ? "text-white/75" : "text-muted-taupe"
          }`}
        >
          {project.technologies.slice(0, 3).join(" · ")}
        </p>

        <div
          className={`mt-2 flex items-center justify-center gap-3 transition-all duration-300 ${
            isActive
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-1.5 pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="font-mono text-[11px] tracking-[0.12em] uppercase text-butter-yellow hover:text-white underline underline-offset-4 cursor-pointer"
          >
            {ctaLabel}
          </button>
          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-mono text-[11px] tracking-[0.1em] uppercase text-white/85 hover:text-butter-yellow"
            >
              <span>Visit</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      </motion.article>
    </motion.div>
  );
}

export default function FannedProjectDeck({
  projects,
  onSelect,
  ctaLabel = "View project",
}: {
  projects: Project[];
  onSelect: (project: Project) => void;
  ctaLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number>(0);

  return (
    <div>
      {/* Phone (< md): Horizontal Snap-Scroll Deck */}
      <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-4 px-2 py-4 -mx-2">
        {projects.map((project, idx) => (
          <FannedCard
            key={project.title}
            project={project}
            index={idx}
            total={projects.length}
            isActive={mobileActiveIndex === idx}
            hasAnyActive={true}
            onHoverStart={() => setMobileActiveIndex(idx)}
            onHoverEnd={() => {}}
            onSelect={onSelect}
            onMobileActivate={() => setMobileActiveIndex(idx)}
            ctaLabel={ctaLabel}
            mode="mobile"
          />
        ))}
      </div>

      {/* Tablet (md to < lg): 2-Column Gentle-Tilt Grid */}
      <div className="hidden md:grid lg:hidden grid-cols-2 gap-6 py-4">
        {projects.map((project, idx) => (
          <FannedCard
            key={project.title}
            project={project}
            index={idx}
            total={projects.length}
            isActive={activeIndex === idx}
            hasAnyActive={activeIndex !== null}
            onHoverStart={() => setActiveIndex(idx)}
            onHoverEnd={() => setActiveIndex(null)}
            onSelect={onSelect}
            onMobileActivate={() => setActiveIndex(idx)}
            ctaLabel={ctaLabel}
            mode="tablet"
          />
        ))}
      </div>

      {/* Laptop / Desktop (lg+): Fanned Playing-Card Arc */}
      <div
        className={`hidden lg:flex items-center justify-center py-8 ${
          projects.length >= 4 ? "gap-0" : "gap-6"
        }`}
      >
        {projects.map((project, idx) => (
          <FannedCard
            key={project.title}
            project={project}
            index={idx}
            total={projects.length}
            isActive={activeIndex === idx}
            hasAnyActive={activeIndex !== null}
            onHoverStart={() => setActiveIndex(idx)}
            onHoverEnd={() => setActiveIndex(null)}
            onSelect={onSelect}
            onMobileActivate={() => setActiveIndex(idx)}
            ctaLabel={ctaLabel}
            mode="desktop"
          />
        ))}
      </div>
    </div>
  );
}
