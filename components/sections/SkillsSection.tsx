"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Code2, GitCommitHorizontal } from "lucide-react";

const skillGroups = [
  {
    id: "languages",
    num: "01",
    title: "Languages",
    subtitle: "Core systems, backend & scripting",
    items: ["Java", "Python", "TypeScript", "SQL", "Lua"],
  },
  {
    id: "frameworks",
    num: "02",
    title: "Frameworks & libraries",
    subtitle: "Services, APIs & reactive interfaces",
    items: ["Spring Boot", "FastAPI", "Next.js", "React.js", "Node.js", "LangChain", "Electron"],
  },
  {
    id: "databases",
    num: "03",
    title: "Databases & messaging",
    subtitle: "Persistence, locks & event streams",
    items: ["Apache Kafka", "Redis", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    id: "cloud",
    num: "04",
    title: "Cloud, DevOps & tooling",
    subtitle: "Orchestration, telemetry & delivery",
    items: [
      "AWS (EC2, S3, IAM, Route 53)",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "Zipkin",
      "REST & JWT",
      "Maven",
      "Postman",
    ],
  },
];

function buildRecentDays(weeks = 18): string[] {
  const days: string[] = [];
  const total = weeks * 7;
  const now = new Date();
  for (let i = total - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function buildWeeklySeries(calendarDates: Record<string, number>, weeks = 12): number[] {
  const days = buildRecentDays(weeks);
  const series: number[] = [];
  for (let w = 0; w < weeks; w++) {
    let sum = 0;
    for (let d = 0; d < 7; d++) {
      sum += calendarDates[days[w * 7 + d]] || 0;
    }
    series.push(sum);
  }
  return series;
}

function SparklineChart({
  values,
  strokeColor,
  fillColor,
  fillOpacity = 0.45,
}: {
  values: number[];
  strokeColor: string;
  fillColor: string;
  fillOpacity?: number;
}) {
  const safeValues = values.length >= 2 ? values : [0, ...values, 0];
  const maxVal = Math.max(1, ...safeValues);
  const width = 220;
  const height = 42;
  const padX = 6;
  const padY = 6;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const pts = safeValues.map((v, i) => {
    const x = padX + (i / Math.max(1, safeValues.length - 1)) * usableW;
    const y = padY + (1 - v / maxVal) * usableH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as [number, number];
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1][0]} ${height - 2} L${pts[0][0]} ${height - 2} Z`;
  const last = pts[pts.length - 1];
  const mid = pts[Math.floor(pts.length / 2)];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-10" fill="none" aria-hidden="true">
      <path d={areaPath} fill={fillColor} opacity={fillOpacity} />
      <path d={linePath} stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={mid[0]} cy={mid[1]} r="2.2" fill="#17130F" />
      <circle cx={last[0]} cy={last[1]} r="3.2" fill={strokeColor} />
    </svg>
  );
}

function AvatarBadge({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-11 h-11 rounded-[10px] border border-warm-border bg-terracotta-tint text-warm-charcoal font-mono text-xs font-semibold flex items-center justify-center shrink-0">
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={44}
      height={44}
      onError={() => setFailed(true)}
      className="w-11 h-11 rounded-[10px] object-cover border border-warm-border bg-warm-cream shrink-0"
    />
  );
}

function ActivityHeatmap({
  calendarDates,
  palette,
}: {
  calendarDates: Record<string, number>;
  palette: "warm" | "forest";
}) {
  const weeks = 18;
  const days = useMemo(() => buildRecentDays(weeks), []);

  const getCellStyle = (count: number) => {
    if (count <= 0) return { fill: "#EAE4D7", opacity: 1 };
    if (count === 1) return { fill: "#E8D3A2", opacity: 1 };
    if (count <= 3) return { fill: "#C9A35C", opacity: 1 };
    if (count <= 5) return { fill: "#A4532F", opacity: 1 };
    return { fill: "#5E2A17", opacity: 1 };
  };

  return (
    <svg viewBox="0 0 214 82" className="w-full h-auto" role="img" aria-label="18-week activity heatmap">
      {Array.from({ length: weeks }).map((_, w) =>
        Array.from({ length: 7 }).map((__, d) => {
          const date = days[w * 7 + d];
          const count = calendarDates[date] || 0;
          const style = getCellStyle(count);
          return (
            <rect
              key={date}
              x={w * 12}
              y={d * 12}
              width="9"
              height="9"
              rx="2"
              fill={style.fill}
              opacity={style.opacity}
            >
              <title>{`${date}: ${count} ${count === 1 ? "entry" : "entries"}`}</title>
            </rect>
          );
        })
      )}
    </svg>
  );
}

function computeStreakStats(calendarDates: Record<string, number>) {
  const entries = Object.entries(calendarDates)
    .filter(([, count]) => count > 0)
    .map(([date]) => date)
    .sort();
  const activeDays = entries.length;
  let longestStreak = 0;
  let currentStreak = 0;
  let prevTime: number | null = null;

  for (const dateStr of entries) {
    const time = new Date(`${dateStr}T00:00:00Z`).getTime();
    if (prevTime !== null && Math.round((time - prevTime) / 86400000) === 1) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }
    if (currentStreak > longestStreak) longestStreak = currentStreak;
    prevTime = time;
  }

  return { activeDays, longestStreak };
}

export default function SkillsSection() {
  const [lc, setLc] = useState({
    username: "notshvet-exe",
    avatar: "/images/hero-profile.jpg",
    ranking: 287279,
    totalSolved: 438,
    easySolved: 158,
    mediumSolved: 233,
    hardSolved: 47,
    calendarDates: {} as Record<string, number>,
  });

  const [gh, setGh] = useState({
    username: "ShvetGhareWork",
    avatar: "https://avatars.githubusercontent.com/ShvetGhareWork",
    publicRepos: 56,
    followers: 5,
    totalContributions: 2191,
    calendarDates: {} as Record<string, number>,
  });

  const [cf, setCf] = useState({
    handle: "notshvet.exe",
    avatar: "/images/codeforces-avatar.jpg",
    rating: 661,
    maxRating: 661,
    rank: "Newbie",
    bestRank: 6995,
    acceptanceRate: 65,
    totalSolved: 58,
    contestsCount: 2,
    ratingSeries: [0, 371, 661],
    calendarDates: {} as Record<string, number>,
  });

  useEffect(() => {
    let ignore = false;

    // 1. LeetCode Live Sync
    Promise.all([
      fetch("https://leetcode-api-faisalshohag.vercel.app/notshvet-exe")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch("https://alfa-leetcode-api.onrender.com/notshvet-exe")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([main, profile]) => {
      if (ignore) return;
      const dateMap: Record<string, number> = {};
      let cal: Record<string, number> = {};
      if (main?.submissionCalendar) {
        if (typeof main.submissionCalendar === "string") {
          try {
            cal = JSON.parse(main.submissionCalendar);
          } catch {}
        } else if (typeof main.submissionCalendar === "object") {
          cal = main.submissionCalendar;
        }
      }
      for (const [ts, cnt] of Object.entries(cal)) {
        const key = new Date(Number(ts) * 1000).toISOString().split("T")[0];
        dateMap[key] = (dateMap[key] || 0) + Number(cnt);
      }

      setLc((prev) => ({
        ...prev,
        avatar: profile?.avatar || prev.avatar,
        ranking: typeof main?.ranking === "number" && main.ranking > 0 ? main.ranking : prev.ranking,
        totalSolved: typeof main?.totalSolved === "number" ? main.totalSolved : prev.totalSolved,
        easySolved: typeof main?.easySolved === "number" ? main.easySolved : prev.easySolved,
        mediumSolved: typeof main?.mediumSolved === "number" ? main.mediumSolved : prev.mediumSolved,
        hardSolved: typeof main?.hardSolved === "number" ? main.hardSolved : prev.hardSolved,
        calendarDates: Object.keys(dateMap).length > 0 ? dateMap : prev.calendarDates,
      }));
    });

    // 2. GitHub Live Sync
    Promise.all([
      fetch("https://api.github.com/users/ShvetGhareWork")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch("https://github-contributions-api.jogruber.de/v4/ShvetGhareWork")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([user, contrib]) => {
      if (ignore) return;
      const dateMap: Record<string, number> = {};
      let totalContribs = 0;
      if (Array.isArray(contrib?.contributions)) {
        for (const item of contrib.contributions as Array<{ date: string; count: number }>) {
          dateMap[item.date] = item.count;
        }
      }
      if (contrib?.total && typeof contrib.total === "object") {
        const totals = contrib.total as Record<string, number>;
        const years = Object.keys(totals);
        const latest = years[years.length - 1];
        totalContribs = totals[latest] || 0;
      }

      setGh((prev) => ({
        ...prev,
        username: user?.login || prev.username,
        avatar: user?.avatar_url || prev.avatar,
        publicRepos: typeof user?.public_repos === "number" ? user.public_repos : prev.publicRepos,
        followers: typeof user?.followers === "number" ? user.followers : prev.followers,
        totalContributions: totalContribs > 0 ? totalContribs : prev.totalContributions,
        calendarDates: Object.keys(dateMap).length > 0 ? dateMap : prev.calendarDates,
      }));
    });

    // 3. Codeforces Live Sync
    (async () => {
      try {
        const uRes = await fetch("https://codeforces.com/api/user.info?handles=notshvet.exe")
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
        const sRes = await fetch("https://codeforces.com/api/user.status?handle=notshvet.exe")
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
        let rRes = await fetch("https://codeforces.com/api/user.rating?handle=notshvet.exe")
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
        if (!rRes || rRes.status !== "OK") {
          await new Promise((res) => setTimeout(res, 1100));
          rRes = await fetch("https://codeforces.com/api/user.rating?handle=notshvet.exe")
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null);
        }
        if (ignore) return;

        const u = uRes?.result?.[0];
        const subs = Array.isArray(sRes?.result) ? sRes.result : [];
        const accepted = subs.filter((s: { verdict?: string }) => s.verdict === "OK");
        const uniqueSolved = new Set(
          accepted.map((s: { problem?: { name?: string } }) => s.problem?.name)
        ).size;

        const dateMap: Record<string, number> = {};
        for (const s of subs as Array<{ creationTimeSeconds: number }>) {
          const key = new Date(s.creationTimeSeconds * 1000).toISOString().split("T")[0];
          dateMap[key] = (dateMap[key] || 0) + 1;
        }

        const history = Array.isArray(rRes?.result) ? rRes.result : [];
        const ratingSeries =
          history.length > 0
            ? [0, ...history.map((r: { newRating: number }) => r.newRating)]
            : u?.rating
            ? [0, u.rating]
            : [0, 371];
        const bestRank =
          history.length > 0
            ? Math.min(...history.map((r: { rank: number }) => r.rank).filter((r: number) => r > 0))
            : undefined;
        const acceptanceRate =
          subs.length > 0 ? Math.round((accepted.length / subs.length) * 100) : undefined;

        setCf((prev) => ({
          ...prev,
          handle: u?.handle || prev.handle,
          avatar: u?.titlePhoto || u?.avatar || prev.avatar,
          rating: typeof u?.rating === "number" ? u.rating : prev.rating,
          maxRating: typeof u?.maxRating === "number" ? u.maxRating : prev.maxRating,
          rank: u?.rank ? u.rank.charAt(0).toUpperCase() + u.rank.slice(1) : prev.rank,
          bestRank: bestRank && Number.isFinite(bestRank) ? bestRank : prev.bestRank,
          acceptanceRate: typeof acceptanceRate === "number" ? acceptanceRate : prev.acceptanceRate,
          totalSolved: uniqueSolved > 0 ? uniqueSolved : prev.totalSolved,
          contestsCount: history.length > 0 ? history.length : prev.contestsCount,
          ratingSeries,
          calendarDates: Object.keys(dateMap).length > 0 ? dateMap : prev.calendarDates,
        }));
      } catch {}
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const lcWeekly = useMemo(() => buildWeeklySeries(lc.calendarDates, 12), [lc.calendarDates]);
  const ghWeekly = useMemo(() => buildWeeklySeries(gh.calendarDates, 12), [gh.calendarDates]);
  const lcStats = useMemo(() => computeStreakStats(lc.calendarDates), [lc.calendarDates]);
  const ghStats = useMemo(() => computeStreakStats(gh.calendarDates), [gh.calendarDates]);
  const lcMedHardPct = lc.totalSolved > 0 ? Math.round(((lc.mediumSolved + lc.hardSolved) / lc.totalSolved) * 100) : 64;

  const prefersReducedMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups = useMemo(
    () =>
      activeGroup === "all"
        ? skillGroups
        : skillGroups.filter((g) => g.id === activeGroup),
    [activeGroup]
  );

  return (
    <section id="skills" className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24 bg-warm-cream">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 sm:gap-12">
        {/* Editorial Header + Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-warm-border">
          <div>
            <h2 className="font-display text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[-0.8px] text-warm-charcoal font-normal">
              Tools &amp; <em className="italic text-terracotta">craft</em>
            </h2>
            <p className="font-mono text-[11px] tracking-[0.06em] text-warm-charcoal/70 mt-3">
              Spoken · English, Marathi, Hindi, Japanese (learning)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              className={`px-3.5 py-1.5 rounded-[8px] border font-mono text-[11px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                activeGroup === "all"
                  ? "border-forest-ink bg-forest-ink text-on-forest-ink"
                  : "border-butter-yellow/40 bg-[#FAF7F0] text-warm-charcoal hover:border-terracotta hover:bg-terracotta hover:text-on-terracotta"
              }`}
            >
              All ({skillGroups.reduce((sum, g) => sum + g.items.length, 0)})
            </button>
            {skillGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={`px-3.5 py-1.5 rounded-[8px] border font-mono text-[11px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  activeGroup === g.id
                    ? "border-forest-ink bg-forest-ink text-on-forest-ink"
                    : "border-butter-yellow/40 bg-[#FAF7F0] text-warm-charcoal hover:border-terracotta hover:bg-terracotta hover:text-on-terracotta"
                }`}
              >
                {g.title.split(" ")[0].replace(/,$/, "")}
              </button>
            ))}
          </div>
        </div>

        {/* Stone Tablet 2x2 Matrix */}
        <div
          className={`grid grid-cols-1 ${
            visibleGroups.length > 1 ? "md:grid-cols-2" : ""
          } gap-5`}
        >
          {visibleGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: groupIdx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group p-6 sm:p-8 bg-[#FAF7F0] border border-butter-yellow/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_10px_rgba(23,19,15,0.04)] flex flex-col justify-between gap-6 transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{ fontFamily: "var(--font-cinzel)" }}
                      className="text-[11px] tracking-[0.14em] text-warm-charcoal/75"
                    >
                      {group.num}
                    </span>
                    <h3 className="font-display text-[26px] sm:text-[28px] leading-none text-warm-charcoal font-normal">
                      {group.title}
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] text-warm-charcoal/70 mt-2">
                    {group.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[11px] tabular-nums text-warm-charcoal/70">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-base text-warm-charcoal/50 group-hover:text-terracotta group-hover:rotate-90 transition-all duration-300 inline-block"
                  >
                    +
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-[8px] bg-warm-cream/80 border border-butter-yellow/30 font-mono text-[12px] text-warm-charcoal hover:border-terracotta hover:bg-terracotta-tint hover:text-on-terracotta-tint transition-colors duration-150"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles: Stone Tablets 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* LeetCode */}
          <div className="group p-6 sm:p-7 bg-[#FAF7F0] border border-butter-yellow/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_10px_rgba(23,19,15,0.04)] transition-colors duration-200 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarBadge
                  src={lc.avatar}
                  alt={`${lc.username} LeetCode avatar`}
                  fallback="LC"
                />
                <div className="min-w-0">
                  <a
                    href={`https://leetcode.com/u/${lc.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
                  >
                    <Code2 size={15} className="text-warm-charcoal group-hover/link:text-terracotta shrink-0 transition-colors" aria-hidden="true" />
                    <span className="font-display text-2xl text-warm-charcoal group-hover/link:text-terracotta transition-colors">LeetCode</span>
                    <ArrowUpRight size={13} className="text-warm-charcoal/65" aria-hidden="true" />
                  </a>
                  <span className="font-mono text-xs text-warm-charcoal/70 truncate block">
                    @{lc.username}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-[8px] bg-butter-yellow text-on-butter-yellow font-mono text-[11px] shrink-0 tabular-nums">
                Rank #{lc.ranking.toLocaleString("en-US")}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-2xl text-warm-charcoal tabular-nums">
                {lc.totalSolved} solved
              </span>
              <span className="font-mono text-xs text-warm-charcoal/70 tabular-nums">
                {lc.easySolved}E · {lc.mediumSolved}M · {lc.hardSolved}H
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-butter-yellow/25">
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Global rank</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  #{lc.ranking.toLocaleString("en-US")}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Med + hard</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {lcMedHardPct}%
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Max streak</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {lcStats.longestStreak}d
                </p>
              </div>
            </div>

            <div className="bg-warm-cream/75 border border-butter-yellow/30 rounded-[8px] p-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-warm-charcoal/70">
                <span>12-week submission velocity</span>
              </div>
              <SparklineChart values={lcWeekly} strokeColor="#17130F" fillColor="#B8944F" fillOpacity={0.28} />
            </div>

            <ActivityHeatmap calendarDates={lc.calendarDates} palette="warm" />
          </div>

          {/* GitHub */}
          <div className="group p-6 sm:p-7 bg-[#FAF7F0] border border-butter-yellow/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_10px_rgba(23,19,15,0.04)] transition-colors duration-200 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarBadge
                  src={gh.avatar}
                  alt={`${gh.username} GitHub avatar`}
                  fallback="GH"
                />
                <div className="min-w-0">
                  <a
                    href={`https://github.com/${gh.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
                  >
                    <GitCommitHorizontal size={15} className="text-warm-charcoal group-hover/link:text-terracotta shrink-0 transition-colors" aria-hidden="true" />
                    <span className="font-display text-2xl text-warm-charcoal group-hover/link:text-terracotta transition-colors">GitHub</span>
                    <ArrowUpRight size={13} className="text-warm-charcoal/65" aria-hidden="true" />
                  </a>
                  <span className="font-mono text-xs text-warm-charcoal/70 truncate block">
                    @{gh.username}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-[8px] bg-warm-cream border border-butter-yellow/35 font-mono text-[11px] text-warm-charcoal/75 shrink-0">
                {gh.publicRepos} repos
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-2xl text-warm-charcoal tabular-nums">
                {gh.totalContributions} contributions
              </span>
              <span className="font-mono text-xs text-warm-charcoal/70">Last 12m</span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-butter-yellow/25">
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Active days</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {ghStats.activeDays}d
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Max streak</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {ghStats.longestStreak}d
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Followers</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {gh.followers}
                </p>
              </div>
            </div>

            <div className="bg-warm-cream/75 border border-butter-yellow/30 rounded-[8px] p-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-warm-charcoal/70">
                <span>12-week commit history</span>
              </div>
              <SparklineChart
                values={ghWeekly}
                strokeColor="#17130F"
                fillColor="#B8944F"
                fillOpacity={0.28}
              />
            </div>

            <ActivityHeatmap calendarDates={gh.calendarDates} palette="forest" />
          </div>

          {/* Codeforces */}
          <div className="group p-6 sm:p-7 bg-[#FAF7F0] border border-butter-yellow/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_10px_rgba(23,19,15,0.04)] transition-colors duration-200 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarBadge
                  src={cf.avatar}
                  alt={`${cf.handle} Codeforces avatar`}
                  fallback="CF"
                />
                <div className="min-w-0">
                  <a
                    href={`https://codeforces.com/profile/${cf.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
                  >
                    <BarChart3 size={15} className="text-warm-charcoal group-hover/link:text-terracotta shrink-0 transition-colors" aria-hidden="true" />
                    <span className="font-display text-2xl text-warm-charcoal group-hover/link:text-terracotta transition-colors">Codeforces</span>
                    <ArrowUpRight size={13} className="text-warm-charcoal/65" aria-hidden="true" />
                  </a>
                  <span className="font-mono text-xs text-warm-charcoal/70 truncate block">
                    {cf.handle}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-[8px] bg-warm-cream border border-butter-yellow/35 font-mono text-[11px] text-warm-charcoal/75 shrink-0">
                {cf.rank}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-2xl text-warm-charcoal tabular-nums">
                {cf.rating} rating · {cf.maxRating} max
              </span>
              <span className="font-mono text-xs text-warm-charcoal/70 tabular-nums">
                {cf.totalSolved} solved
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-butter-yellow/25">
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Best rank</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  #{cf.bestRank.toLocaleString("en-US")}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Accuracy</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {cf.acceptanceRate}%
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-warm-charcoal/70">Contests</p>
                <p className="font-mono text-xs font-medium text-warm-charcoal tabular-nums">
                  {cf.contestsCount}
                </p>
              </div>
            </div>

            <div className="bg-warm-cream/75 border border-butter-yellow/30 rounded-[8px] p-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-warm-charcoal/70">
                <span>
                  Contest rating ({cf.contestsCount} {cf.contestsCount === 1 ? "round" : "rounds"})
                </span>
              </div>
              <SparklineChart values={cf.ratingSeries} strokeColor="#17130F" fillColor="#B8944F" fillOpacity={0.28} />
            </div>

            <ActivityHeatmap calendarDates={cf.calendarDates} palette="warm" />
          </div>
        </div>
      </div>
    </section>
  );
}
