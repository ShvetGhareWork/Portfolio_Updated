"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const TRACK_HEIGHT = 144;
const THUMB_HEIGHT = 36;

export default function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const activeProgress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const thumbY = useTransform(
    activeProgress,
    [0, 1],
    [0, TRACK_HEIGHT - THUMB_HEIGHT]
  );

  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      const doc = document.documentElement;
      setScrollable(doc.scrollHeight > window.innerHeight + 24);
    };

    checkScrollable();
    window.addEventListener("resize", checkScrollable, { passive: true });
    const observer = new ResizeObserver(checkScrollable);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("resize", checkScrollable);
      observer.disconnect();
    };
  }, []);

  if (!scrollable) return null;

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientY - rect.top - THUMB_HEIGHT / 2) / (TRACK_HEIGHT - THUMB_HEIGHT))
    );
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetY = ratio * maxScroll;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div
      aria-hidden="true"
      className="fixed right-3 sm:right-4 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center justify-center"
    >
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        style={{ height: TRACK_HEIGHT }}
        className="relative w-[6px] rounded-full bg-warm-charcoal/18 overflow-hidden cursor-pointer hover:bg-warm-charcoal/25 transition-colors duration-200"
      >
        <motion.div
          style={{ height: THUMB_HEIGHT, y: thumbY }}
          className="w-full rounded-full bg-warm-charcoal/75"
        />
      </div>
    </div>
  );
}
