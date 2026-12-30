"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

type PhaseId = "healthy" | "anomaly" | "gate" | "recovered";

interface PhaseConfig {
  id: PhaseId;
  label: string;
  pillText: string;
  accent: string;
  softBg: string;
  border: string;
  activeCardIndex: number;
  targetLatency: number;
  targetScore: number;
  targetHikari: number;
  targetAmplitude: number;
  targetSpeed: number;
  targetDamping: number;
  startTime: number;
  endTime: number;
}

const PHASES: PhaseConfig[] = [
  {
    id: "healthy",
    label: "Healthy",
    pillText: "HEALTHY · 16/16 PODS RUNNING",
    accent: "#059669",
    softBg: "#ECFDF5",
    border: "rgba(5, 150, 105, 0.28)",
    activeCardIndex: 0,
    targetLatency: 28,
    targetScore: 0.14,
    targetHikari: 0,
    targetAmplitude: 6,
    targetSpeed: 2.2,
    targetDamping: 0,
    startTime: 0,
    endTime: 2.4,
  },
  {
    id: "anomaly",
    label: "Anomaly",
    pillText: "ANOMALY · SCORE 0.84 (> 0.62)",
    accent: "#DC2626",
    softBg: "#FEF2F2",
    border: "rgba(220, 38, 38, 0.30)",
    activeCardIndex: 1,
    targetLatency: 412,
    targetScore: 0.84,
    targetHikari: 4,
    targetAmplitude: 56,
    targetSpeed: 4.8,
    targetDamping: 0,
    startTime: 2.4,
    endTime: 5.0,
  },
  {
    id: "gate",
    label: "Safety Gate",
    pillText: "SAFETY GATE · HIKARICP = 0",
    accent: "#D97706",
    softBg: "#FFFBEB",
    border: "rgba(217, 119, 6, 0.32)",
    activeCardIndex: 2,
    targetLatency: 146,
    targetScore: 0.64,
    targetHikari: 0,
    targetAmplitude: 24,
    targetSpeed: 3.1,
    targetDamping: 0.45,
    startTime: 5.0,
    endTime: 7.5,
  },
  {
    id: "recovered",
    label: "Recovered",
    pillText: "RECOVERED · K3S POD RECYCLED",
    accent: "#059669",
    softBg: "#ECFDF5",
    border: "rgba(5, 150, 105, 0.28)",
    activeCardIndex: 3,
    targetLatency: 28,
    targetScore: 0.16,
    targetHikari: 0,
    targetAmplitude: 7,
    targetSpeed: 2.0,
    targetDamping: 0.85,
    startTime: 7.5,
    endTime: 10.0,
  },
];

const CYCLE_DURATION = 10;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function MediCoreSimulation({
  isPlaying: externalPlaying = true,
  compact = false,
}: {
  isPlaying?: boolean;
  compact?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [manualPaused, setManualPaused] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const [shockKey, setShockKey] = useState(0);

  // Smooth interpolated telemetry refs for organic waveform & number transitions
  const smoothRef = useRef({
    latency: 28,
    score: 0.14,
    amplitude: 6,
    wavePhase: 0,
  });
  const lastPhaseRef = useRef<PhaseId>("healthy");

  const activePlaying = externalPlaying && !manualPaused && !prefersReducedMotion;

  const currentPhase = useMemo(() => {
    const t = simTime % CYCLE_DURATION;
    return (
      PHASES.find((p) => t >= p.startTime && t < p.endTime) || PHASES[0]
    );
  }, [simTime]);

  useEffect(() => {
    if (lastPhaseRef.current !== currentPhase.id) {
      lastPhaseRef.current = currentPhase.id;
      setShockKey((k) => k + 1);
    }
  }, [currentPhase.id]);

  useEffect(() => {
    if (!activePlaying) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      setSimTime((prev) => {
        const next = (prev + dt) % CYCLE_DURATION;
        const phase =
          PHASES.find((p) => next >= p.startTime && next < p.endTime) ||
          PHASES[0];

        const factor = 1 - Math.exp(-dt * 4.5);
        smoothRef.current.latency = lerp(
          smoothRef.current.latency,
          phase.targetLatency,
          factor
        );
        smoothRef.current.score = lerp(
          smoothRef.current.score,
          phase.targetScore,
          factor
        );
        smoothRef.current.amplitude = lerp(
          smoothRef.current.amplitude,
          phase.targetAmplitude,
          factor
        );
        smoothRef.current.wavePhase += dt * phase.targetSpeed;
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activePlaying]);

  const jumpToPhase = (phase: PhaseConfig) => {
    smoothRef.current.latency = phase.targetLatency;
    smoothRef.current.score = phase.targetScore;
    smoothRef.current.amplitude = phase.targetAmplitude;
    setSimTime(phase.startTime + 0.15);
  };

  const displayLatency = Math.round(
    prefersReducedMotion ? currentPhase.targetLatency : smoothRef.current.latency
  );
  const displayScore = (
    prefersReducedMotion ? currentPhase.targetScore : smoothRef.current.score
  ).toFixed(2);
  const displayAmp = prefersReducedMotion
    ? currentPhase.targetAmplitude
    : smoothRef.current.amplitude;
  const wavePhase = smoothRef.current.wavePhase;

  // Build organic high-DPI SVG waveform & area fill
  const { linePath, areaPath, headX, headY } = useMemo(() => {
    const width = 920;
    const baselineY = 92;
    const points: Array<[number, number]> = [];
    const steps = 56;
    const progressRatio = (simTime % CYCLE_DURATION) / CYCLE_DURATION;

    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const x = ratio * width;
      const envelope =
        currentPhase.id === "anomaly"
          ? Math.exp(-Math.pow((ratio - 0.55) / 0.22, 2)) * 1.15 + 0.25
          : currentPhase.id === "gate"
          ? (1 - ratio * 0.55) * 0.7
          : 0.45;
      const wave =
        Math.sin(ratio * 14 - wavePhase) * displayAmp * 0.55 * envelope +
        Math.cos(ratio * 23 - wavePhase * 1.4) * displayAmp * 0.22;
      const y = Math.max(16, Math.min(126, baselineY - Math.abs(wave) * 0.9 - wave * 0.25));
      points.push([Number(x.toFixed(1)), Number(y.toFixed(1))]);
    }

    const line = points
      .map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0]} ${p[1]}`)
      .join(" ");
    const area = `${line} L ${width} 136 L 0 136 Z`;
    const headIdx = Math.min(
      points.length - 1,
      Math.max(0, Math.round(progressRatio * steps))
    );
    const [hx, hy] = points[headIdx];

    return { linePath: line, areaPath: area, headX: hx, headY: hy };
  }, [currentPhase.id, displayAmp, simTime, wavePhase]);

  const cards = [
    {
      idx: 0,
      step: "01 · TELEMETRY",
      title: "Prometheus",
      metric: `p99 latency: ${displayLatency}ms`,
      badge: "SCRAPE :9090",
    },
    {
      idx: 1,
      step: "02 · ML DETECTOR",
      title: "Isolation Forest",
      metric: `anomaly score: ${displayScore}`,
      badge: "FASTAPI :8000",
    },
    {
      idx: 2,
      step: "03 · SAFETY GATE",
      title: "Tx Integrity",
      metric: `HikariCP active: ${currentPhase.targetHikari}`,
      badge: "ZERO CORRUPTION",
    },
    {
      idx: 3,
      step: "04 · REMEDIATION",
      title: "k3s Controller",
      metric:
        currentPhase.id === "recovered"
          ? "Pod recycled safely"
          : currentPhase.id === "gate"
          ? "Draining connections"
          : "Standby · Ready",
      badge: "AUTO-HEAL",
    },
  ];

  // Packet position along conduit
  const packetProgress = ((simTime * (currentPhase.id === "anomaly" ? 0.6 : 0.35)) % 1) * 100;

  return (
    <div
      style={{
        backgroundImage:
          "radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
      className={`w-full h-full bg-[#F6F8FB] text-[#0F172A] flex flex-col justify-between select-none overflow-hidden ${
        compact ? "p-3 sm:p-4 gap-2.5" : "p-4 sm:p-6 lg:p-7 gap-4"
      }`}
    >
      {/* Top Header & Semantic State Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span
            className={`font-semibold tracking-tight text-[#0F172A] ${
              compact ? "text-xs sm:text-sm" : "text-base sm:text-lg"
            }`}
          >
            MediCore EHR
          </span>
          <span
            className={`font-mono text-[#64748B] truncate ${
              compact ? "hidden sm:inline text-[10px]" : "text-[11px] sm:text-xs"
            }`}
          >
            Application-Aware Self-Healing Microservices
          </span>
        </div>

        {/* Status Pill with Phase-Transition Shockwave Ring */}
        <div className="relative inline-flex items-center">
          {!prefersReducedMotion && (
            <motion.span
              key={shockKey}
              initial={{ scale: 0.92, opacity: 0.55 }}
              animate={{ scale: 1.18, opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ borderColor: currentPhase.accent }}
              className="pointer-events-none absolute inset-0 rounded-full border-2"
            />
          )}
          <div
            style={{
              backgroundColor: currentPhase.softBg,
              borderColor: currentPhase.border,
              color: currentPhase.accent,
            }}
            className={`relative inline-flex items-center gap-2 rounded-full border font-mono font-medium transition-colors duration-300 ${
              compact
                ? "px-2.5 py-1 text-[9px] sm:text-[10px]"
                : "px-3.5 py-1.5 text-[10px] sm:text-xs"
            }`}
          >
            <span
              style={{ backgroundColor: currentPhase.accent }}
              className="w-1.5 h-1.5 rounded-full shrink-0"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={currentPhase.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="tabular-nums whitespace-nowrap"
              >
                {currentPhase.pillText}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 4-Stage Pipeline Cards + Animated Telemetry Conduit */}
      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3.5 items-stretch">
        {/* Horizontal Animated Conduit (Desktop/Tablet) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-[12%] right-[12%] top-1/2 -translate-y-1/2 h-[2px] bg-[#17130F]/8 z-0 overflow-hidden"
        >
          <div
            style={{
              left: `${packetProgress}%`,
              backgroundColor:
                currentPhase.id === "anomaly"
                  ? "#DC2626"
                  : currentPhase.id === "gate"
                  ? "#D97706"
                  : "#2563EB",
            }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full transition-colors duration-300"
          />
        </div>

        {cards.map((card) => {
          const isFocused = currentPhase.activeCardIndex === card.idx;
          const focusColor =
            currentPhase.id === "anomaly" && card.idx === 1
              ? "#DC2626"
              : currentPhase.id === "gate" && card.idx === 2
              ? "#D97706"
              : currentPhase.id === "recovered" && card.idx === 3
              ? "#059669"
              : "#2563EB";

          return (
            <motion.div
              key={card.step}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: isFocused ? -3 : 0,
                      scale: isFocused ? 1.015 : 1,
                    }
              }
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              style={{
                borderColor: isFocused
                  ? focusColor
                  : "rgba(15, 23, 42, 0.09)",
                boxShadow: isFocused
                  ? "0 10px 26px -10px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255,255,255,0.9)"
                  : "0 4px 14px -6px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
              }}
              className={`relative z-10 rounded-[10px] bg-white border flex flex-col justify-between transition-colors duration-300 ${
                compact ? "p-2.5 gap-1.5" : "p-3.5 sm:p-4 gap-2.5"
              }`}
            >
              <span
                className={`font-mono tracking-[0.08em] uppercase text-[#64748B] ${
                  compact ? "text-[8px] sm:text-[9px]" : "text-[10px]"
                }`}
              >
                {card.step}
              </span>

              <div>
                <h4
                  className={`font-semibold text-[#0F172A] leading-tight ${
                    compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
                  }`}
                >
                  {card.title}
                </h4>
                <p
                  className={`font-mono tabular-nums text-[#334155] mt-0.5 ${
                    compact ? "text-[9px] sm:text-[10px]" : "text-[11px] sm:text-xs"
                  }`}
                >
                  {card.metric}
                </p>
              </div>

              <span
                style={{
                  color: isFocused ? focusColor : "#475569",
                  borderColor: isFocused
                    ? `${focusColor}44`
                    : "rgba(15, 23, 42, 0.1)",
                  backgroundColor: isFocused ? `${focusColor}0D` : "#F8FAFC",
                }}
                className={`w-fit rounded-full border font-mono uppercase tracking-[0.06em] transition-colors duration-300 ${
                  compact
                    ? "px-2 py-0.5 text-[8px]"
                    : "px-2.5 py-0.5 text-[9px] sm:text-[10px]"
                }`}
              >
                {card.badge}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Prometheus Actuator Stream Waveform */}
      <div
        style={{
          borderColor: "rgba(15, 23, 42, 0.09)",
          boxShadow:
            "0 6px 20px -8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
        className={`rounded-[12px] bg-white border flex flex-col justify-between ${
          compact ? "p-2.5 gap-1.5" : "p-3.5 sm:p-4 gap-2"
        }`}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] text-[#64748B]">
          <span className="truncate uppercase tracking-[0.08em]">
            Prometheus Actuator Stream · Stateful Escalates to PHI-Redacted Groq AI
          </span>
          <span className="text-[#2563EB] shrink-0 font-medium">
            10 SERVICES · EUREKA + KAFKA
          </span>
        </div>

        <svg
          viewBox="0 0 920 140"
          className={`w-full ${compact ? "h-16 sm:h-24" : "h-24 sm:h-32"}`}
          fill="none"
          aria-label="Prometheus live anomaly waveform"
        >
          <defs>
            <linearGradient id="medicoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={currentPhase.accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={currentPhase.accent} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Threshold Line (0.620) */}
          <line
            x1="0"
            y1="52"
            x2="920"
            y2="52"
            stroke="#DC2626"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x="6"
            y="46"
            fill="#DC2626"
            fillOpacity="0.65"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            THRESHOLD 0.62
          </text>

          {/* Area & Curve */}
          <path d={areaPath} fill="url(#medicoreAreaGrad)" />
          <path
            d={linePath}
            stroke={currentPhase.accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Leading Playhead Node + Halo */}
          <circle
            cx={headX}
            cy={headY}
            r="9"
            fill={currentPhase.accent}
            fillOpacity="0.18"
          />
          <circle cx={headX} cy={headY} r="4" fill={currentPhase.accent} />
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#0F172A]/8">
          <span
            className={`font-mono text-[#64748B] truncate ${
              compact ? "text-[8px] sm:text-[9px]" : "text-[10px] sm:text-[11px]"
            }`}
          >
            Java 21 · Spring Boot 3 · Next.js 16 · FastAPI · Apache Kafka · k3s · Prometheus · Grafana
          </span>

          {/* Scrubber + Play/Pause Controls */}
          {!compact && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setManualPaused((p) => !p)}
                aria-label={manualPaused ? "Play simulation" : "Pause simulation"}
                className="w-6 h-6 rounded-full border border-[#0F172A]/12 bg-[#F6F8FB] hover:bg-[#E2E8F0] text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
              >
                {manualPaused ? <Play size={11} /> : <Pause size={11} />}
              </button>
              <div className="flex items-center gap-1.5">
                {PHASES.map((p) => {
                  const active = currentPhase.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpToPhase(p)}
                      title={p.label}
                      aria-label={`Jump to ${p.label} phase`}
                      style={{
                        backgroundColor: active ? p.accent : "rgba(15, 23, 42, 0.16)",
                      }}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        active ? "w-5" : "w-2 hover:opacity-80"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
