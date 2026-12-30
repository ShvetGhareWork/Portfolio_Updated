"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

const CURTAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DOCK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SWEEP_EASE: [number, number, number, number] = [0.37, 0, 0.25, 1];

const STORAGE_KEY = "sg-intro-last-set";

let hasPlayedThisLoad = false;

declare global {
  interface Window {
    __sgIntroDone?: boolean;
    __sgIntroLogoLanded?: boolean;
  }
}

interface IntroImageMeta {
  id: string;
  src: string;
  alt: string;
  caption: string;
  desktopPosition: string;
  mobilePosition: string;
}

const LEFT_GROUP: IntroImageMeta[] = [
  {
    id: "oedipus",
    src: "/intro/oedipus.webp",
    alt: "Oedipus and the Sphinx",
    caption: "Oedipus",
    desktopPosition: "52% 28%",
    mobilePosition: "50% 24%",
  },
  {
    id: "orpheus",
    src: "/intro/orpheus.webp",
    alt: "Orpheus",
    caption: "Orpheus",
    desktopPosition: "42% 28%",
    mobilePosition: "44% 22%",
  },
  {
    id: "electra",
    src: "/intro/electra.webp",
    alt: "Electra at the Tomb of Agamemnon",
    caption: "Electra",
    desktopPosition: "48% 12%",
    mobilePosition: "48% 14%",
  },
  {
    id: "achilles",
    src: "/intro/achilles.webp",
    alt: "The Rage of Achilles",
    caption: "Achilles",
    desktopPosition: "58% 45%",
    mobilePosition: "54% 52%",
  },
  {
    id: "hector",
    src: "/intro/angelica.webp",
    alt: "Hector Taking Leave of Andromache",
    caption: "Hector",
    desktopPosition: "50% 30%",
    mobilePosition: "50% 30%",
  },
];

const MIDDLE_GROUP: IntroImageMeta[] = [
  {
    id: "circe",
    src: "/intro/circe.webp",
    alt: "Circe Invidiosa",
    caption: "Circe",
    desktopPosition: "48% 18%",
    mobilePosition: "48% 16%",
  },
  {
    id: "pandora",
    src: "/intro/pandora.webp",
    alt: "Pandora",
    caption: "Pandora",
    desktopPosition: "45% 30%",
    mobilePosition: "45% 24%",
  },
  {
    id: "circe-cup",
    src: "/intro/circe-cup.webp",
    alt: "Circe Offering the Cup to Ulysses",
    caption: "Circe",
    desktopPosition: "50% 24%",
    mobilePosition: "50% 20%",
  },
  {
    id: "perseus",
    src: "/intro/balefulhead.webp",
    alt: "Perseus and the Baleful Head",
    caption: "Perseus",
    desktopPosition: "50% 24%",
    mobilePosition: "50% 22%",
  },
];

const RIGHT_GROUP: IntroImageMeta[] = [
  {
    id: "persephone",
    src: "/intro/persephone.webp",
    alt: "Proserpine",
    caption: "Persephone",
    desktopPosition: "46% 14%",
    mobilePosition: "46% 14%",
  },
  {
    id: "return-of-persephone",
    src: "/intro/return-of-persephone.webp",
    alt: "The Return of Persephone",
    caption: "The Return",
    desktopPosition: "52% 22%",
    mobilePosition: "52% 20%",
  },
  {
    id: "medea",
    src: "/intro/medea.webp",
    alt: "Medea",
    caption: "Medea",
    desktopPosition: "44% 24%",
    mobilePosition: "44% 20%",
  },
  {
    id: "jason",
    src: "/intro/jason.webp",
    alt: "Jason and Medea",
    caption: "Jason",
    desktopPosition: "52% 18%",
    mobilePosition: "52% 18%",
  },
];

function pickDifferent(group: IntroImageMeta[], lastId?: string): IntroImageMeta {
  const candidates = lastId ? group.filter((item) => item.id !== lastId) : group;
  const pool = candidates.length > 0 ? candidates : group;
  return pool[Math.floor(Math.random() * pool.length)];
}

function selectIntroColumns(): [IntroImageMeta, IntroImageMeta, IntroImageMeta] {
  let lastIds: string[] | null = null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 3) {
        lastIds = parsed.map(String);
      }
    }
  } catch {
    // Storage unavailable; fall back to default selection
  }

  const chosen: [IntroImageMeta, IntroImageMeta, IntroImageMeta] = lastIds
    ? [
        pickDifferent(LEFT_GROUP, lastIds[0]),
        pickDifferent(MIDDLE_GROUP, lastIds[1]),
        pickDifferent(RIGHT_GROUP, lastIds[2]),
      ]
    : [LEFT_GROUP[0], MIDDLE_GROUP[0], RIGHT_GROUP[0]];

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(chosen.map((c) => c.id))
    );
  } catch {
    // Ignore storage write errors
  }

  return chosen;
}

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

function fireIntroLogoLanded() {
  window.__sgIntroLogoLanded = true;
  window.dispatchEvent(new Event("sg-intro-logo-landed"));
}

function releaseScrollLock() {
  document.body.style.overflow = "";
  window.__lenis?.start();
}

function scrollToTopImmediate() {
  window.scrollTo(0, 0);
  window.__lenis?.scrollTo(0, { immediate: true });
}

function markSessionPlayed() {
  hasPlayedThisLoad = true;
}

function hasSessionPlayed(): boolean {
  return hasPlayedThisLoad;
}

export default function IntroPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [loaderGreeting, setLoaderGreeting] = useState<"wait" | "hi">("wait");
  const [selectedCols, setSelectedCols] = useState<
    [IntroImageMeta, IntroImageMeta, IntroImageMeta] | null
  >(null);

  const [colRevealed, setColRevealed] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [failedCols, setFailedCols] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [threadVisible, setThreadVisible] = useState(false);
  const [threadFading, setThreadFading] = useState(false);
  const [parting, setParting] = useState(false);
  const [docking, setDocking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const logoRef = useRef<HTMLImageElement | null>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const colThresholdsRef = useRef<[number, number, number]>([0.25, 0.5, 0.75]);
  const viewportRef = useRef({ w: 1280, h: 800 });
  const isMobileRef = useRef(false);
  const sweepActiveRef = useRef(false);

  // Single shared progress + synchronized S/thread motion values
  const threadProgress = useMotionValue(0);
  const threadTipX = useMotionValue(0);
  const logoX = useMotionValue(0);
  const logoY = useMotionValue(0);
  const logoScale = useMotionValue(1);

  const measureLayout = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    viewportRef.current = { w: vw, h: vh };
    isMobileRef.current = mobile;
    setIsMobile(mobile);

    if (mobile) {
      colThresholdsRef.current = [0.25, 0.5, 0.75];
    } else {
      const measured: [number, number, number] = [0.25, 0.5, 0.75];
      for (let i = 0; i < 3; i++) {
        const el = colRefs.current[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && vw > 0) {
            measured[i] = Math.min(
              0.98,
              Math.max(0.02, (rect.left + rect.width / 2) / vw)
            );
          }
        }
      }
      colThresholdsRef.current = measured;
    }

    if (sweepActiveRef.current) {
      const p = threadProgress.get();
      const tipX = p * vw;
      threadTipX.set(tipX);
      logoX.set(tipX - vw / 2);

      const thresholds = colThresholdsRef.current;
      setColRevealed((prev) => [
        prev[0] || p >= thresholds[0],
        prev[1] || p >= thresholds[1],
        prev[2] || p >= thresholds[2],
      ]);
    }
  }, [logoX, threadProgress, threadTipX]);

  const dismiss = useCallback(() => {
    sweepActiveRef.current = false;
    markSessionPlayed();
    scrollToTopImmediate();
    fireIntroComplete();
    fireIntroLogoLanded();
    releaseScrollLock();
    setVisible(false);
  }, []);

  // Step 1: Check session / reduced motion, lock scroll, pick 3 images, preload during 3s loader
  useEffect(() => {
    if (prefersReducedMotion || hasSessionPlayed()) {
      fireIntroComplete();
      fireIntroLogoLanded();
      releaseScrollLock();
      setVisible(false);
      return;
    }

    window.__sgIntroDone = false;
    window.__sgIntroLogoLanded = false;
    scrollToTopImmediate();
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";

    const chosen = selectIntroColumns();
    setSelectedCols(chosen);
    const preloadSrcs = [...chosen.map((c) => c.src), "/logo-sg.webp"];

    let cancelled = false;
    let assetsReady = false;
    let minDelayReady = false;

    const tryFinishLoader = () => {
      if (!cancelled && assetsReady && minDelayReady) {
        setAssetsLoaded(true);
      }
    };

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

    Promise.all(preloadSrcs.map((src) => preloadAsset(src))).then(() => {
      assetsReady = true;
      tryFinishLoader();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hiTimer);
      window.clearTimeout(minTimer);
      releaseScrollLock();
    };
  }, [prefersReducedMotion]);

  // Step 2: Keep column center thresholds updated on resize
  useEffect(() => {
    if (!assetsLoaded || !visible) return;
    measureLayout();
    const rafId = window.requestAnimationFrame(measureLayout);
    window.addEventListener("resize", measureLayout);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measureLayout);
    };
  }, [assetsLoaded, visible, measureLayout]);

  // Step 3: Ariadne's golden thread choreography (~3.5s total after loader)
  useEffect(() => {
    if (!assetsLoaded || !visible) return;

    const timers: number[] = [];
    const controls: Array<{ stop: () => void }> = [];

    measureLayout();
    const unsubscribeProgress = threadProgress.on("change", (p) => {
      const vw = viewportRef.current.w;
      const tipX = p * vw;
      threadTipX.set(tipX);
      if (sweepActiveRef.current) {
        logoX.set(tipX - vw / 2);
      }
      const thresholds = colThresholdsRef.current;
      setColRevealed((prev) => {
        const next0 = prev[0] || p >= thresholds[0];
        const next1 = prev[1] || p >= thresholds[1];
        const next2 = prev[2] || p >= thresholds[2];
        if (next0 === prev[0] && next1 === prev[1] && next2 === prev[2]) {
          return prev;
        }
        return [next0, next1, next2];
      });
    });

    // 0.00s - 0.25s: Loader bar, % and "Hi there" fade out first while single S stays centered.
    // 0.25s - 0.55s: Same S glides from center to left edge of the screen.
    timers.push(
      window.setTimeout(() => {
        measureLayout();
        const leftEdgeX = -viewportRef.current.w / 2;
        controls.push(
          animate(logoX, leftEdgeX, { duration: 0.3, ease: DOCK_EASE })
        );
      }, 250)
    );

    // 0.55s - 2.35s: Thread & S sweep left -> right in lockstep from same threadProgress
    timers.push(
      window.setTimeout(() => {
        measureLayout();
        threadProgress.set(0);
        threadTipX.set(0);
        sweepActiveRef.current = true;
        setThreadVisible(true);
        controls.push(
          animate(threadProgress, 1, { duration: 1.8, ease: SWEEP_EASE })
        );
      }, 550)
    );

    // 2.35s - 2.55s: Thread fades out completely before parting
    timers.push(
      window.setTimeout(() => {
        sweepActiveRef.current = false;
        setThreadFading(true);
      }, 2350)
    );

    // 2.55s - 3.40s: Reveal home page underneath, slide columns apart, dock S to navbar logo
    timers.push(
      window.setTimeout(() => {
        scrollToTopImmediate();
        fireIntroComplete();
        setThreadVisible(false);
        setParting(true);
        setDocking(true);

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const targetEl = document.querySelector<HTMLElement>("[data-navbar-logo]");
        const baseSize = logoRef.current?.offsetWidth || 48;

        let dx = -vw / 2 + 48;
        let dy = -vh / 2 + 34;
        let targetScale = 0.68;

        if (targetEl) {
          const tRect = targetEl.getBoundingClientRect();
          dx = tRect.left + tRect.width / 2 - vw / 2;
          dy = tRect.top + tRect.height / 2 - vh / 2;
          targetScale = tRect.width / Math.max(1, baseSize);
        }

        controls.push(animate(logoX, dx, { duration: 0.85, ease: DOCK_EASE }));
        controls.push(animate(logoY, dy, { duration: 0.85, ease: DOCK_EASE }));
        controls.push(
          animate(logoScale, targetScale, { duration: 0.85, ease: DOCK_EASE })
        );
      }, 2550)
    );

    // 3.45s: All slides finished & S has landed -> show navbar logo immediately, mark played
    timers.push(
      window.setTimeout(() => {
        scrollToTopImmediate();
        fireIntroLogoLanded();
        markSessionPlayed();
      }, 3450)
    );

    // 3.50s: Unmount overlay cleanly with zero blank frame
    timers.push(
      window.setTimeout(() => {
        releaseScrollLock();
        setVisible(false);
      }, 3500)
    );

    return () => {
      unsubscribeProgress();
      timers.forEach((id) => window.clearTimeout(id));
      controls.forEach((c) => c.stop());
    };
  }, [
    assetsLoaded,
    visible,
    measureLayout,
    threadProgress,
    threadTipX,
    logoX,
    logoY,
    logoScale,
  ]);

  return (
    <AnimatePresence onExitComplete={releaseScrollLock}>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0 }}
          className="fixed inset-0 z-[9999] overflow-hidden select-none flex items-center justify-center"
        >
          {/* Backdrop — fades out when columns part so home page reveals underneath with no blank frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: parting ? 0 : 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0 z-0 bg-[#F4F0E8]"
          />

          {/* Loader Bar, Percentage & Greeting (positioned below the single centered S) */}
          <AnimatePresence>
            {!assetsLoaded && (
              <motion.div
                key="loader-ui"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="fixed left-1/2 top-1/2 -translate-x-1/2 pt-11 z-20 flex flex-col items-center gap-3 px-6 pointer-events-none"
              >
                <div className="w-40 h-[2px] bg-warm-charcoal/12 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadPct}%` }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-full bg-[#B8944F]"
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
                        className="font-mono text-[11px] tracking-[0.22em] uppercase text-warm-charcoal/55 whitespace-nowrap"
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
                        className="font-display italic text-2xl text-terracotta whitespace-nowrap"
                      >
                        Hi there
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ariadne's Golden SVG Thread — BEHIND the images (z-[5]), visible only in margins & gaps */}
          {assetsLoaded && threadVisible && (
            <motion.svg
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: threadFading ? 0 : 1 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-none fixed left-0 top-1/2 -translate-y-1/2 w-screen h-2 z-[5] overflow-visible"
            >
              <motion.line
                x1={0}
                y1={4}
                x2={threadTipX}
                y2={4}
                stroke="#B8944F"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </motion.svg>
          )}

          {/* 3 Equal Columns (Desktop: 3:5 aspect ratio, ~75vh) / 3 Stacked Horizontal Bands (Mobile) */}
          {assetsLoaded && selectedCols && (
            <div className="relative z-10 w-[88vw] h-[75dvh] md:w-[min(92vw,calc(135vh+2rem))] md:h-[75vh] grid grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1 gap-3 sm:gap-4">
              {selectedCols.map((item, idx) => {
                const isRevealed = colRevealed[idx];
                const partAnimate = parting
                  ? isMobile
                    ? idx === 1
                      ? { x: "115vw", y: 0 }
                      : { x: "-115vw", y: 0 }
                    : idx === 0
                    ? { x: "-115vw", y: 0 }
                    : idx === 1
                    ? { x: 0, y: "-110vh" }
                    : { x: "115vw", y: 0 }
                  : { x: 0, y: 0 };

                return (
                  <motion.div
                    key={item.id}
                    ref={(el) => {
                      colRefs.current[idx] = el;
                    }}
                    initial={{ x: 0, y: 0 }}
                    animate={partAnimate}
                    transition={{ duration: 0.85, ease: DOCK_EASE }}
                    className="w-full h-full flex flex-col gap-1.5 sm:gap-2 overflow-hidden"
                  >
                    <motion.div
                      initial={{ clipPath: "inset(0 0 100% 0)" }}
                      animate={{
                        clipPath: isRevealed
                          ? "inset(0 0 0% 0)"
                          : "inset(0 0 100% 0)",
                      }}
                      transition={{ duration: 0.82, ease: CURTAIN_EASE }}
                      className="flex-1 min-h-0 w-full overflow-hidden bg-warm-cream"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        onError={() => {
                          setFailedCols((prev) => {
                            if (prev[idx]) return prev;
                            const next: [boolean, boolean, boolean] = [...prev];
                            next[idx] = true;
                            return next;
                          });
                        }}
                        style={{
                          objectPosition: isMobile
                            ? item.mobilePosition
                            : item.desktopPosition,
                        }}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    {!failedCols[idx] && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={
                          isRevealed
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 4 }
                        }
                        transition={{
                          duration: 0.35,
                          delay: isRevealed ? 0.55 : 0,
                          ease: DOCK_EASE,
                        }}
                        style={{ fontFamily: "var(--font-cinzel)" }}
                        className="shrink-0 text-[13px] leading-none text-warm-charcoal text-center tracking-[0.14em]"
                      >
                        {item.caption}
                      </motion.p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Single S Logo Element — Loader -> Thread Tip -> Navbar Logo */}
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
            <motion.img
              ref={logoRef}
              src="/logo-sg.webp"
              alt=""
              style={{
                x: logoX,
                y: logoY,
                scale: logoScale,
              }}
              className={`w-12 h-12 sm:w-14 sm:h-14 object-contain transition-[filter] duration-300 ${
                docking || !assetsLoaded
                  ? "drop-shadow-none mix-blend-multiply"
                  : "drop-shadow-[0_4px_14px_rgba(217,178,95,0.5)]"
              }`}
            />
          </div>

          {/* Skip Button */}
          {!docking && (
            <button
              type="button"
              onClick={dismiss}
              className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-40 px-4 py-2 rounded-full border border-warm-border bg-soft-card/90 text-warm-charcoal hover:border-terracotta hover:text-terracotta font-mono text-xs transition-colors duration-[180ms] cursor-pointer"
            >
              Skip →
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
