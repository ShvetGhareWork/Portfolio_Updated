"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function RevealLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.75, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const timelineData: TimelineEntry[] = [
  {
    title: "Dec 2026 – Jun 2027",
    content: (
      <article className="flex flex-col gap-4 max-w-2xl">
        <RevealLine delay={0.05}>
          <h4 className="font-display text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.4px] text-warm-charcoal font-normal">
            Distributed Systems &amp; Software Engineering Research Intern{" "}
            <em className="italic text-terracotta">— Redkross Research Foundation</em>
          </h4>
        </RevealLine>

        <RevealLine delay={0.14}>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-warm-charcoal/70">
            Remote / Hybrid · DPIIT Recognised Startup (Section 8) · 6-month fellowship
          </p>
        </RevealLine>

        <div className="flex flex-col gap-3 pt-2 text-[16px] leading-[27px] text-warm-charcoal/90">
          <RevealLine delay={0.24}>
            <p>
              Working on live distributed systems and software engineering projects as part of the Redkross Research Foundation internship fellowship.
            </p>
          </RevealLine>
          <RevealLine delay={0.34}>
            <p>
              Participating in research and development activities under experienced mentor guidance, bridging academic systems engineering with real-world production challenges.
            </p>
          </RevealLine>
        </div>
      </article>
    ),
  },
  {
    title: "Feb 2026",
    content: (
      <article className="flex flex-col gap-4 max-w-2xl">
        <RevealLine delay={0.05}>
          <h4 className="font-display text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.4px] text-warm-charcoal font-normal">
            Project Lead &amp; Full-Stack Developer{" "}
            <em className="italic text-terracotta">— EduAble</em>
          </h4>
        </RevealLine>

        <RevealLine delay={0.14}>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-warm-charcoal/70">
            1st Place · Code Automata ver. 2.0 · Next.js, Node.js, MongoDB, FFmpeg, n8n
          </p>
        </RevealLine>

        <div className="flex flex-col gap-3 pt-2 text-[16px] leading-[27px] text-warm-charcoal/90">
          <RevealLine delay={0.24}>
            <p>
              Reduced caption setup time by ~80% by engineering an automated n8n webhook and FFmpeg pipeline that extracts audio and generates SRT subtitle files on every upload.
            </p>
          </RevealLine>
          <RevealLine delay={0.34}>
            <p>
              Designed and deployed a full-stack LMS across 3 disability categories (visual, hearing, cognitive) with accessible video streaming, AI transcripts, and JWT authentication, serving 100+ users.
            </p>
          </RevealLine>
          <RevealLine delay={0.44}>
            <p>
              Led the team and owned delivery of EduAble, winning 1st place at Code Automata ver. 2.0 (CSMIT Panvel) among 20+ teams.
            </p>
          </RevealLine>
        </div>

        <RevealLine delay={0.52} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
          <div className="rounded-[4px] overflow-hidden border border-warm-border bg-soft-card">
            <img
              src="/projects/edu-able.webp"
              alt="EduAble accessibility-first LMS platform"
              width={1400}
              height={788}
              loading="lazy"
              decoding="async"
              className="w-full h-36 sm:h-44 object-cover object-top"
            />
          </div>
          <div className="rounded-[4px] overflow-hidden border border-warm-border bg-soft-card">
            <img
              src="/projects/zerogrid.webp"
              alt="ZeroGrid rescue coordination platform"
              width={1400}
              height={788}
              loading="lazy"
              decoding="async"
              className="w-full h-36 sm:h-44 object-cover object-top"
            />
          </div>
        </RevealLine>
      </article>
    ),
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full overflow-clip border-b border-warm-border bg-warm-cream"
    >
      <Timeline data={timelineData} />
    </section>
  );
}
