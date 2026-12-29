"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const CURTAIN_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const DOCK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

let hasPlayedThisLoad = false;

declare global {
  interface Window {
    __sgIntroDone?: boolean;
  }
}

type PlatePhase = "hidden" | "in" | "out";

const plates = [
  {
    src: "/intro/greek-1.jpg",
    alt: "Athena beside marble Parthenon columns and olive tree",
    className:
      "top-8 left-4 w-52 h-32 sm:top-10 sm:left-8 sm:w-72 sm:h-44 lg:top-12 lg:left-14 lg:w-[360px] lg:h-[210px]",
    inAt: 150,
    outAt: 2050,
  },
  {
    src: "/intro/greek-2.jpg",
    alt: "Winged Icarus soaring toward golden sun rays",
    className:
      "top-[28%] right-4 w-36 h-36 sm:top-12 sm:right-8 sm:w-52 sm:h-52 lg:top-14 lg:right-14 lg:w-[250px] lg:h-[250px]",
    inAt: 950,
    outAt: 2850,
  },
  {
    src: "/intro/greek-3.jpg",
    alt: "Classical Greek temple overlooking Aegean waves",
    className:
      "bottom-16 left-4 w-56 h-32 sm:bottom-10 sm:left-1/2 sm:-translate-x-1/2 sm:w-80 sm:h-44 lg:bottom-12 lg:w-[400px] lg:h-[220px]",
    inAt: 1800,
    outAt: 3600,
  },
];

function fireIntroComplete() {
  window.__sgIntroDone = true;
  window.dispatchEvent(new Event("sg-intro-complete"));
}

export default function IntroPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasPlayedThisLoad);
  const [platePhases, setPlatePhases] = useState<PlatePhase[]>([
    "hidden",
    "hidden",
    "hidden",
  ]);
  const [bgColor, setBgColor] = useState("#F8F7F4");
  const [docking, setDocking] = useState(false);
  const [dockTarget, setDockTarget] = useState({ x: 0, y: 0, scale: 0.7 });
  const logoRef = useRef<HTMLImageElement | null>(null);

  const dismiss = useCallback(() => {
    hasPlayedThisLoad = true;
    fireIntroComplete();
    setVisible(false);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || hasPlayedThisLoad) {
      hasPlayedThisLoad = true;
      fireIntroComplete();
      setVisible(false);
      return;
    }

    hasPlayedThisLoad = true;
    window.__sgIntroDone = false;
    window.__lenis?.stop();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers: number[] = [];

    // Independent staggered in & out timers for each plate
    plates.forEach((plate, idx) => {
      timers.push(
        window.setTimeout(() => {
          setPlatePhases((prev) => {
            const next = [...prev];
            next[idx] = "in";
            return next;
          });
        }, plate.inAt)
      );

      timers.push(
        window.setTimeout(() => {
          setPlatePhases((prev) => {
            const next = [...prev];
            next[idx] = "out";
            return next;
          });
        }, plate.outAt)
      );
    });

    // Subtle porcelain-and-indigo canvas tint shifts aligned with each Greek mythology plate
    timers.push(window.setTimeout(() => setBgColor("#F1EFE8"), 220));
    timers.push(window.setTimeout(() => setBgColor("#ECEBF4"), 1050));
    timers.push(window.setTimeout(() => setBgColor("#EAEBF0"), 1900));
    timers.push(window.setTimeout(() => setBgColor("#F8F7F4"), 3750));

    // Smoothly glide center logo to top-left navbar slot
    timers.push(
      window.setTimeout(() => {
        const targetEl = document.querySelector<HTMLElement>("[data-navbar-logo]");
        const sourceEl = logoRef.current;
        if (targetEl && sourceEl) {
          const tRect = targetEl.getBoundingClientRect();
          const sRect = sourceEl.getBoundingClientRect();
          const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
          const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
          const scale = tRect.width / Math.max(1, sRect.width);
          setDockTarget({ x: dx, y: dy, scale });
        } else {
          setDockTarget({
            x: -window.innerWidth / 2 + 48,
            y: -window.innerHeight / 2 + 34,
            scale: 0.72,
          });
        }
        setDocking(true);
      }, 3800)
    );

    timers.push(
      window.setTimeout(() => {
        fireIntroComplete();
      }, 4450)
    );

    timers.push(
      window.setTimeout(() => {
        setVisible(false);
      }, 4850)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        window.__lenis?.start();
      }}
    >
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio introduction"
          initial={{ backgroundColor: "#F8F7F4", opacity: 1 }}
          animate={{ backgroundColor: bgColor, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            backgroundColor: { duration: 1.25, ease: "easeInOut" },
            opacity: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] overflow-hidden select-none bg-[#F8F7F4]"
        >
          {/* Sharp-Edged Greek Mythology Plates — Slow & Independent In/Out */}
          {plates.map((plate, idx) => {
            const p = platePhases[idx];
            const clip =
              p === "hidden"
                ? "inset(0 100% 0 0)"
                : p === "in"
                ? "inset(0 0% 0 0)"
                : "inset(0 0 0 100%)";

            return (
              <motion.div
                key={plate.src}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: clip }}
                transition={{
                  duration: p === "out" ? 0.9 : 0.95,
                  ease: CURTAIN_EASE,
                }}
                className={`absolute rounded-none overflow-hidden border border-warm-charcoal/10 bg-[#FFFFFF] shadow-[0_18px_40px_-18px_rgba(31,42,36,0.16)] pointer-events-none ${plate.className}`}
              >
                <img
                  src={plate.src}
                  alt={plate.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );
          })}

          {/* Center Emblem -> Glides Smoothly to Top-Left Navbar Logo */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none px-6 text-center">
            <motion.img
              ref={logoRef}
              src="/logo-sg.webp"
              alt=""
              initial={{ opacity: 0, scale: 0.92, x: 0, y: 0 }}
              animate={
                docking
                  ? {
                      opacity: 1,
                      x: dockTarget.x,
                      y: dockTarget.y,
                      scale: dockTarget.scale,
                    }
                  : {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                    }
              }
              transition={{
                duration: docking ? 1.05 : 0.85,
                ease: DOCK_EASE,
              }}
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain mix-blend-multiply"
            />
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: docking ? 0 : 1,
                y: docking ? -4 : 0,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] tracking-[0.18em] uppercase text-warm-charcoal/70"
            >
              Shvet Ghare · Portfolio
            </motion.span>
          </div>

          {/* Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-20 px-4 py-2 rounded-full border border-warm-border bg-soft-card/90 text-warm-charcoal hover:border-terracotta hover:text-terracotta font-mono text-xs transition-colors duration-[180ms] cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
