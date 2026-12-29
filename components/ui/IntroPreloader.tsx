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
    alt: "Celestial starry blindfolded marble bust illustration",
    // BIG top-left plate
    className:
      "top-5 left-4 w-[76vw] h-[43vw] sm:top-8 sm:left-8 sm:w-[440px] sm:h-[248px] lg:top-10 lg:left-12 lg:w-[540px] lg:h-[304px]",
    inAt: 120,
    outAt: 2050,
  },
  {
    src: "/intro/greek-2.jpg",
    alt: "Classical marble bust with Veni Vidi Vici",
    // SMALL upper-right plate
    className:
      "top-[36%] right-4 w-[44vw] h-[25vw] sm:top-12 sm:right-10 sm:w-[220px] sm:h-[124px] lg:top-14 lg:right-16 lg:w-[260px] lg:h-[146px]",
    inAt: 900,
    outAt: 2750,
  },
  {
    src: "/intro/greek-3.jpg",
    alt: "Classical maritime storm with ships and lightning",
    // BIG lower-right plate
    className:
      "bottom-16 left-4 w-[72vw] h-[40vw] sm:bottom-10 sm:right-10 sm:left-auto sm:w-[430px] sm:h-[242px] lg:bottom-10 lg:right-12 lg:w-[510px] lg:h-[286px]",
    inAt: 1750,
    outAt: 3550,
  },
];

const PRELOAD_SRCS = [...plates.map((p) => p.src), "/logo-sg.webp"];

function preloadAsset(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

function fireIntroComplete() {
  window.__sgIntroDone = true;
  window.dispatchEvent(new Event("sg-intro-complete"));
}

export default function IntroPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasPlayedThisLoad);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [platePhases, setPlatePhases] = useState<PlatePhase[]>([
    "hidden",
    "hidden",
    "hidden",
  ]);
  const [bgColor, setBgColor] = useState("#F8F7F4");
  const [loaderGreeting, setLoaderGreeting] = useState<"wait" | "hi">("wait");
  const [docking, setDocking] = useState(false);
  const [logoPose, setLogoPose] = useState({
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
  });
  const logoRef = useRef<HTMLImageElement | null>(null);

  const dismiss = useCallback(() => {
    hasPlayedThisLoad = true;
    fireIntroComplete();
    setVisible(false);
  }, []);

  // Step 1: Preload all intro images + transparent logo before starting plate choreography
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

    let cancelled = false;
    let assetsReady = false;
    let minDelayReady = false;

    const tryFinishLoader = () => {
      if (!cancelled && assetsReady && minDelayReady) {
        setAssetsLoaded(true);
      }
    };

    // Smoothly count 0 -> 100% across ~2.2s while waiting for both preload & 3s minimum
    const startTime = performance.now();
    let rafId = 0;
    const tickPct = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / 2200) * 100));
      setLoadPct(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tickPct);
      }
    };
    rafId = window.requestAnimationFrame(tickPct);

    const hiTimer = window.setTimeout(() => {
      if (!cancelled) setLoaderGreeting("hi");
    }, 1750);

    const minTimer = window.setTimeout(() => {
      minDelayReady = true;
      setLoadPct(100);
      tryFinishLoader();
    }, 3000);

    Promise.all(PRELOAD_SRCS.map((src) => preloadAsset(src))).then(() => {
      assetsReady = true;
      tryFinishLoader();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hiTimer);
      window.clearTimeout(minTimer);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
    };
  }, [prefersReducedMotion]);

  // Step 2: Run plate reveal, faint exquisite bg tints, and transparent logo journey
  useEffect(() => {
    if (!assetsLoaded || !visible) return;

    const timers: number[] = [];
    const vw = window.innerWidth;
    const vh = window.innerHeight;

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

    // Faint, exquisite light-theme background tints synced to each Greek plate
    timers.push(window.setTimeout(() => setBgColor("#EEF0F8"), 150)); // Celestial lavender-ivory (greek-1)
    timers.push(window.setTimeout(() => setBgColor("#EAECEF"), 950)); // Cool alabaster marble (greek-2)
    timers.push(window.setTimeout(() => setBgColor("#F4EFE4"), 1800)); // Warm sunlit amber-sand (greek-3)
    timers.push(window.setTimeout(() => setBgColor("#F8F7F4"), 3700)); // Porcelain home canvas

    // Transparent logo glides gracefully through the 3 images
    timers.push(
      window.setTimeout(() => {
        setLogoPose({
          x: -Math.min(vw * 0.22, 240),
          y: -Math.min(vh * 0.16, 120),
          scale: 1.08,
          rotate: -8,
        });
      }, 220)
    );

    timers.push(
      window.setTimeout(() => {
        setLogoPose({
          x: Math.min(vw * 0.24, 280),
          y: -Math.min(vh * 0.14, 105),
          scale: 0.94,
          rotate: 8,
        });
      }, 1050)
    );

    timers.push(
      window.setTimeout(() => {
        setLogoPose({
          x: Math.min(vw * 0.16, 190),
          y: Math.min(vh * 0.16, 120),
          scale: 1.12,
          rotate: -4,
        });
      }, 1900)
    );

    // Final glide from current waypoint straight to original [data-navbar-logo] spot
    timers.push(
      window.setTimeout(() => {
        const targetEl = document.querySelector<HTMLElement>("[data-navbar-logo]");
        const baseSize = logoRef.current?.offsetWidth || 56;
        if (targetEl) {
          const tRect = targetEl.getBoundingClientRect();
          const dx = tRect.left + tRect.width / 2 - vw / 2;
          const dy = tRect.top + tRect.height / 2 - vh / 2;
          const scale = tRect.width / Math.max(1, baseSize);
          setLogoPose({ x: dx, y: dy, scale, rotate: 0 });
        } else {
          setLogoPose({
            x: -vw / 2 + 48,
            y: -vh / 2 + 34,
            scale: 0.65,
            rotate: 0,
          });
        }
        setDocking(true);
      }, 3750)
    );

    timers.push(
      window.setTimeout(() => {
        fireIntroComplete();
      }, 4800)
    );

    timers.push(
      window.setTimeout(() => {
        setVisible(false);
      }, 4950)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [assetsLoaded, visible]);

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
            opacity: { duration: 0.75, ease: DOCK_EASE },
          }}
          className="fixed inset-0 z-[9999] overflow-hidden select-none bg-[#F8F7F4]"
        >
          {/* Minimal Light Preloader (shown until all plates are decoded) */}
          <AnimatePresence>
            {!assetsLoaded && (
              <motion.div
                key="loader"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3.5 px-6"
              >
                <img
                  src="/logo-sg.webp"
                  alt=""
                  className="w-12 h-12 object-contain mix-blend-multiply opacity-85"
                />
                <div className="w-40 h-[2px] bg-warm-charcoal/12 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadPct}%` }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-full bg-terracotta"
                  />
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-warm-charcoal/55 tabular-nums">
                  {loadPct}%
                </span>
                <div className="h-6 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    {loaderGreeting === "wait" ? (
                      <motion.span
                        key="wait"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="font-mono text-[11px] tracking-[0.22em] uppercase text-warm-charcoal/55"
                      >
                        Wait on hold
                      </motion.span>
                    ) : (
                      <motion.span
                        key="hi"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: DOCK_EASE }}
                        className="font-display italic text-2xl text-terracotta"
                      >
                        Hi there
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Alternating Big / Small / Big Sharp-Edged Greek Mythology Plates */}
          {assetsLoaded &&
            plates.map((plate, idx) => {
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
                  className={`absolute rounded-none overflow-hidden border border-warm-charcoal/12 bg-[#FFFFFF] shadow-[0_20px_48px_-18px_rgba(28,27,46,0.18)] pointer-events-none ${plate.className}`}
                >
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}

          {/* Transparent SG Logo Moving Through the Images -> Original Navbar Spot */}
          {assetsLoaded && (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
              <motion.img
                ref={logoRef}
                src="/logo-sg.webp"
                alt=""
                initial={{ opacity: 0, scale: 0.88, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: 1,
                  x: logoPose.x,
                  y: logoPose.y,
                  scale: logoPose.scale,
                  rotate: logoPose.rotate,
                }}
                transition={{
                  duration: docking ? 1.05 : 1.15,
                  ease: DOCK_EASE,
                }}
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain mix-blend-multiply drop-shadow-[0_10px_22px_rgba(28,27,46,0.18)]"
              />
            </div>
          )}

          {/* Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-40 px-4 py-2 rounded-full border border-warm-border bg-soft-card/90 text-warm-charcoal hover:border-terracotta hover:text-terracotta font-mono text-xs transition-colors duration-[180ms] cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
