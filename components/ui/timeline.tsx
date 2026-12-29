"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({
  data,
  eyebrow,
  heading,
  description = "From leading hackathon-winning teams and research fellowships to organizing campus-wide cultural festivals as Cultural Secretary.",
}: {
  data: TimelineEntry[];
  eyebrow?: string;
  heading?: React.ReactNode;
  description?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateHeight = () => {
      setHeight(el.getBoundingClientRect().height);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 75%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <div
      className="w-full bg-warm-cream text-warm-charcoal font-body px-5 sm:px-8 lg:px-12"
      ref={containerRef}
    >
      <div className="max-w-[1200px] mx-auto pt-16 sm:pt-20 lg:pt-24 pb-6 border-b border-warm-border flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          {eyebrow && (
            <span className="font-mono text-xs text-muted-taupe">{eyebrow}</span>
          )}
          <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] leading-[1.08] tracking-[-0.8px] text-warm-charcoal font-normal">
            {heading ?? (
              <>
                Leadership in <em className="italic text-terracotta">delivery</em>
              </>
            )}
          </h2>
        </div>
        <p className="text-[14px] sm:text-[15px] leading-[22px] text-muted-taupe max-w-md">
          {description}
        </p>
      </div>

      <div ref={ref} className="relative max-w-[1200px] mx-auto pb-16 sm:pb-24">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-24 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-20 items-center top-32 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-0 md:left-3 w-10 rounded-full bg-warm-cream border border-warm-border flex items-center justify-center">
                <div className="h-3.5 w-3.5 rounded-full bg-butter-yellow border border-terracotta" />
              </div>
              <motion.h3
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="hidden md:block font-display text-2xl md:pl-20 md:text-4xl font-normal text-warm-charcoal"
              >
                {item.title}
              </motion.h3>
            </div>

            <div className="relative pl-14 pr-1 sm:pl-16 md:pl-4 w-full">
              <h3 className="md:hidden block font-display text-2xl sm:text-3xl mb-4 text-left font-normal text-warm-charcoal">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Vertical Timeline Track & Continuous Scroll-Driven Terracotta Beam */}
        <div
          style={{ height: `${height}px` }}
          className="absolute left-[19px] md:left-8 top-0 overflow-hidden w-[2px] bg-warm-border/70"
        >
          <motion.div
            style={{
              height: prefersReducedMotion ? height : heightTransform,
              opacity: prefersReducedMotion ? 1 : opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b from-butter-yellow via-terracotta to-terracotta rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
