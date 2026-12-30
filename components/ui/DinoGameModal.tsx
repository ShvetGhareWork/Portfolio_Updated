"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, X } from "lucide-react";

interface DinoGameModalProps {
  open: boolean;
  onClose: () => void;
}

const LOGICAL_W = 640;
const LOGICAL_H = 220;
const GROUND_Y = 178;
const DINO_X = 56;
const DINO_W = 34;
const DINO_H = 38;
const GRAVITY = 0.68;
const JUMP_VY = -12.6;

interface Obstacle {
  x: number;
  w: number;
  h: number;
  y: number;
  type: "cactus-sm" | "cactus-lg" | "bird";
}

function drawPixelDino(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  legFrame: number,
  dead: boolean
) {
  ctx.fillStyle = "#17130F";
  // Head & snout
  ctx.fillRect(x + 14, y, 18, 12);
  ctx.fillRect(x + 18, y + 12, 10, 4);
  // Eye
  ctx.fillStyle = "#F4F0E8";
  ctx.fillRect(x + 20, y + 3, 3, 3);
  if (dead) {
    ctx.fillStyle = "#A4532F";
    ctx.fillRect(x + 19, y + 2, 5, 5);
  }
  ctx.fillStyle = "#17130F";
  // Neck & torso
  ctx.fillRect(x + 10, y + 12, 12, 14);
  ctx.fillRect(x + 6, y + 16, 14, 12);
  // Tail
  ctx.fillRect(x, y + 16, 6, 6);
  ctx.fillRect(x + 2, y + 20, 6, 6);
  // Tiny arm
  ctx.fillRect(x + 22, y + 18, 5, 3);
  // Legs
  if (legFrame === 0) {
    ctx.fillRect(x + 9, y + 28, 4, 10);
    ctx.fillRect(x + 17, y + 28, 4, 6);
  } else {
    ctx.fillRect(x + 9, y + 28, 4, 6);
    ctx.fillRect(x + 17, y + 28, 4, 10);
  }
}

function drawCactus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = "#A4532F";
  const trunkW = Math.max(6, Math.floor(w * 0.36));
  const trunkX = x + Math.floor((w - trunkW) / 2);
  ctx.fillRect(trunkX, y, trunkW, h);
  // Left arm
  ctx.fillRect(x, y + Math.floor(h * 0.28), trunkX - x, 4);
  ctx.fillRect(x, y + Math.floor(h * 0.16), 4, Math.floor(h * 0.16) + 4);
  // Right arm
  ctx.fillRect(trunkX + trunkW, y + Math.floor(h * 0.38), x + w - (trunkX + trunkW), 4);
  ctx.fillRect(x + w - 4, y + Math.floor(h * 0.22), 4, Math.floor(h * 0.2) + 4);
}

function drawBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  wingUp: boolean
) {
  ctx.fillStyle = "#B8944F";
  ctx.fillRect(x + 6, y + 8, 18, 7);
  ctx.fillRect(x, y + 10, 8, 4);
  if (wingUp) {
    ctx.fillRect(x + 10, y, 8, 8);
  } else {
    ctx.fillRect(x + 10, y + 15, 8, 7);
  }
}

export default function DinoGameModal({ open, onClose }: DinoGameModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [hiScore, setHiScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const restartRef = useRef<(() => void) | null>(null);
  const jumpRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("sg-dino-hi") || "0");
      if (!Number.isNaN(saved)) setHiScore(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    window.__lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        jumpRef.current?.();
      } else if (e.key === "Enter") {
        e.preventDefault();
        restartRef.current?.();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let dinoY = GROUND_Y - DINO_H;
    let dinoVy = 0;
    let isJumping = false;
    let speed = 5.4;
    let dist = 0;
    let currentScore = 0;
    let frame = 0;
    let dead = false;
    let hasStarted = false;
    let nextSpawn = 240;
    let obstacles: Obstacle[] = [];
    const pebbles = Array.from({ length: 18 }, (_, i) => ({
      x: i * 42 + (i % 3) * 11,
      w: i % 2 === 0 ? 4 : 2,
    }));

    const resetGame = () => {
      dinoY = GROUND_Y - DINO_H;
      dinoVy = 0;
      isJumping = false;
      speed = 5.4;
      dist = 0;
      currentScore = 0;
      frame = 0;
      dead = false;
      hasStarted = true;
      nextSpawn = 240;
      obstacles = [];
      setScore(0);
      setGameOver(false);
      setStarted(true);
    };

    const triggerJump = () => {
      if (!hasStarted) {
        resetGame();
      }
      if (dead) {
        resetGame();
        return;
      }
      if (!isJumping) {
        dinoVy = JUMP_VY;
        isJumping = true;
      }
    };

    jumpRef.current = triggerJump;
    restartRef.current = resetGame;

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Subtle background grid lines
      ctx.strokeStyle = "rgba(23, 19, 15, 0.05)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < LOGICAL_W; gx += 64) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, LOGICAL_H);
        ctx.stroke();
      }

      // Ground line
      ctx.strokeStyle = "#17130F";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(LOGICAL_W, GROUND_Y);
      ctx.stroke();

      // Pebbles
      ctx.fillStyle = "rgba(23, 19, 15, 0.25)";
      for (const p of pebbles) {
        if (hasStarted && !dead) {
          p.x -= speed;
          if (p.x < -10) p.x = LOGICAL_W + Math.random() * 40;
        }
        ctx.fillRect(p.x, GROUND_Y + 7, p.w, 2);
      }

      if (hasStarted && !dead) {
        // Physics
        dinoY += dinoVy;
        dinoVy += GRAVITY;
        if (dinoY >= GROUND_Y - DINO_H) {
          dinoY = GROUND_Y - DINO_H;
          dinoVy = 0;
          isJumping = false;
        }

        // Score & speed progression
        dist += speed;
        const nextScore = Math.floor(dist / 10);
        if (nextScore !== currentScore) {
          currentScore = nextScore;
          setScore(currentScore);
        }
        speed = Math.min(11.5, 5.4 + currentScore * 0.0055);

        // Spawn obstacles
        nextSpawn -= speed;
        if (nextSpawn <= 0) {
          const canBird = currentScore > 220 && Math.random() > 0.72;
          if (canBird) {
            obstacles.push({
              x: LOGICAL_W + 20,
              w: 26,
              h: 20,
              y: Math.random() > 0.5 ? GROUND_Y - 56 : GROUND_Y - 34,
              type: "bird",
            });
          } else {
            const large = Math.random() > 0.5;
            const h = large ? 40 : 28;
            const w = large ? 24 : 18;
            obstacles.push({
              x: LOGICAL_W + 20,
              w,
              h,
              y: GROUND_Y - h,
              type: large ? "cactus-lg" : "cactus-sm",
            });
          }
          nextSpawn = 220 + Math.random() * 190 - Math.min(70, currentScore * 0.08);
        }

        // Move & collide obstacles
        const dinoBox = {
          x: DINO_X + 6,
          y: dinoY + 4,
          w: DINO_W - 12,
          h: DINO_H - 8,
        };

        for (let i = obstacles.length - 1; i >= 0; i--) {
          const ob = obstacles[i];
          ob.x -= speed;
          if (ob.x + ob.w < -20) {
            obstacles.splice(i, 1);
            continue;
          }

          if (
            dinoBox.x < ob.x + ob.w - 3 &&
            dinoBox.x + dinoBox.w > ob.x + 3 &&
            dinoBox.y < ob.y + ob.h - 3 &&
            dinoBox.y + dinoBox.h > ob.y + 3
          ) {
            dead = true;
            setGameOver(true);
            setHiScore((prev) => {
              const best = Math.max(prev, currentScore);
              try {
                window.localStorage.setItem("sg-dino-hi", String(best));
              } catch {
                // ignore storage errors
              }
              return best;
            });
          }
        }
      }

      // Draw obstacles
      for (const ob of obstacles) {
        if (ob.type === "bird") {
          drawBird(ctx, ob.x, ob.y, Math.floor(frame / 10) % 2 === 0);
        } else {
          drawCactus(ctx, ob.x, ob.y, ob.w, ob.h);
        }
      }

      // Draw Dino
      const legFrame = isJumping ? 0 : Math.floor(frame / 6) % 2;
      drawPixelDino(ctx, DINO_X, dinoY, legFrame, dead);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      jumpRef.current = null;
      restartRef.current = null;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Dino Runner Mini-Game"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-forest-ink/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[700px] rounded-[16px] border border-warm-border bg-soft-card shadow-[0_28px_70px_-18px_rgba(23,19,15,0.35)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-warm-border bg-warm-cream/65">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-warm-charcoal font-medium">
                  Dino Runner
                </span>
                <span className="font-mono text-[11px] text-muted-taupe hidden sm:inline">
                  Space / Click to jump
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="font-mono text-xs tabular-nums flex items-center gap-3">
                  <span className="text-muted-taupe">
                    HI {String(hiScore).padStart(5, "0")}
                  </span>
                  <span className="text-warm-charcoal font-medium">
                    {String(score).padStart(5, "0")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Dino game"
                  className="w-8 h-8 rounded-[9px] border border-warm-border bg-soft-card text-warm-charcoal hover:border-terracotta hover:text-terracotta flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Canvas */}
            <div
              onClick={() => jumpRef.current?.()}
              className="relative bg-warm-cream cursor-pointer select-none"
            >
              <canvas
                ref={canvasRef}
                className="w-full h-auto block aspect-[640/220]"
              />

              {(!started || gameOver) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-warm-cream/60 backdrop-blur-[1px]">
                  <p className="font-display text-3xl text-warm-charcoal">
                    {gameOver ? "Game Over" : "Ready to Run"}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      restartRef.current?.();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[9px] bg-terracotta text-on-terracotta font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-terracotta-hover transition-colors cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>{gameOver ? "Play Again" : "Start (Space)"}</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
