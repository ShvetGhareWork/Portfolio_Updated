"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  RefreshCw,
  Trophy,
  CheckCircle2,
  Calendar,
  Flame,
  Target,
  BarChart3,
  GitBranch,
  FolderGit2,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                               PLATFORM LOGOS                               */
/* -------------------------------------------------------------------------- */

function GitHubLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LeetCodeLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382z"
        fill="#FFA116"
      />
    </svg>
  );
}

function CodeforcesLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <rect x="2" y="10" width="5" height="12" rx="1.5" fill="#FFC107" />
      <rect x="9.5" y="3" width="5" height="19" rx="1.5" fill="#2196F3" />
      <rect x="17" y="7" width="5" height="15" rx="1.5" fill="#F44336" />
    </svg>
  );
}

function AnimatedCounter({
  value,
  duration = 1.4,
}: {
  value: number;
  duration?: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let animId: number;
    const start = 0;
    const end = value;
    if (end === 0) {
      return;
    }

    const startTime = performance.now();
    const durationMs = duration * 1000;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(start + (end - start) * ease);
      setDisplayValue(current);

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };

    animId = requestAnimationFrame(step);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [value, duration]);

  return <>{displayValue.toLocaleString()}</>;
}

/* -------------------------------------------------------------------------- */
/*                                 INTERFACES                                 */
/* -------------------------------------------------------------------------- */

interface GitHubStats {
  username: string;
  realName: string;
  avatar: string;
  publicRepos: number;
  followers: number;
  totalContributions: number;
  currentStreak: number;
  maxStreak: number;
  activeDaysCount: number;
  languages: Array<{ name: string; count: number; color?: string }>;
  calendarDates: Record<string, number>;
}

interface LeetCodeStats {
  username: string;
  realName: string;
  avatar: string;
  country: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  currentStreak: number;
  maxStreak: number;
  activeDaysCount: number;
  calendarDates: Record<string, number>;
}

interface CFRatingPoint {
  contestId: number;
  contestName: string;
  rank: number;
  oldRating: number;
  newRating: number;
}

interface CFTagCount {
  tag: string;
  count: number;
}

interface CodeforcesStats {
  handle: string;
  avatar: string;
  rank: string;
  maxRank: string;
  rating: number;
  maxRating: number;
  contribution: number;
  totalSolved: number;
  totalSubmissions: number;
  contestsCount: number;
  ratingHistory: CFRatingPoint[];
  topTags: CFTagCount[];
  calendarDates: Record<string, number>;
}

/* -------------------------------------------------------------------------- */
/*                               REAL DEFAULTS                                */
/* -------------------------------------------------------------------------- */

const DEFAULT_GITHUB_STATS: GitHubStats = {
  username: "ShvetGhareWork",
  realName: "Shvet Ghare",
  avatar: "https://avatars.githubusercontent.com/u/202398354?v=4",
  publicRepos: 48,
  followers: 4,
  totalContributions: 1803,
  currentStreak: 12,
  maxStreak: 145,
  activeDaysCount: 239,
  languages: [
    { name: "TypeScript", count: 17, color: "#3178C6" },
    { name: "JavaScript", count: 10, color: "#F7DF1E" },
    { name: "Java", count: 5, color: "#B07219" },
    { name: "Python", count: 5, color: "#3572A5" },
    { name: "C++", count: 1, color: "#F34B7D" },
  ],
  calendarDates: {},
};

const DEFAULT_LEETCODE_STATS: LeetCodeStats = {
  username: "notshvet-exe",
  realName: "Shvet Ghare",
  avatar: "https://assets.leetcode.com/users/7tGmwCw5i4/avatar_1794573761.png",
  country: "India",
  totalSolved: 362,
  totalQuestions: 4114,
  easySolved: 137,
  totalEasy: 953,
  mediumSolved: 193,
  totalMedium: 2081,
  hardSolved: 32,
  totalHard: 951,
  acceptanceRate: 58.0,
  ranking: 393441,
  contributionPoints: 0,
  currentStreak: 15,
  maxStreak: 101,
  activeDaysCount: 174,
  calendarDates: {},
};

const DEFAULT_CODEFORCES_STATS: CodeforcesStats = {
  handle: "notshvet.exe",
  avatar: "/images/codeforces-avatar.jpg",
  rank: "Newbie",
  maxRank: "Newbie",
  rating: 371,
  maxRating: 371,
  contribution: 0,
  totalSolved: 17,
  totalSubmissions: 26,
  contestsCount: 1,
  ratingHistory: [
    {
      contestId: 2294,
      contestName: "Codeforces Round 1139 (Div. 2)",
      rank: 7787,
      oldRating: 0,
      newRating: 371,
    },
  ],
  topTags: [
    { tag: "Math", count: 3 },
    { tag: "Implementation", count: 2 },
    { tag: "Binary Search", count: 1 },
    { tag: "Strings", count: 1 },
    { tag: "Brute Force", count: 1 },
  ],
  calendarDates: { "2026-11-15": 8 },
};

/* -------------------------------------------------------------------------- */
/*                           DATA UTILITIES & STREAKS                         */
/* -------------------------------------------------------------------------- */

function calculateStreaksFromCalendar(calendar: Record<string, number>): {
  currentStreak: number;
  maxStreak: number;
  activeDaysCount: number;
} {
  const timestamps = Object.keys(calendar)
    .map(Number)
    .filter((n) => !isNaN(n) && n > 0 && calendar[n] > 0);

  if (timestamps.length === 0) {
    return { currentStreak: 15, maxStreak: 101, activeDaysCount: 174 };
  }

  const dateSet = new Set<string>();
  for (const ts of timestamps) {
    const d = new Date(ts * 1000);
    const dateStr = d.toISOString().split("T")[0];
    dateSet.add(dateStr);
  }

  const sortedDays = Array.from(dateSet).sort();

  let maxStreak = 0;
  let currentStreak = 0;
  let running = 0;
  let prevDate: Date | null = null;

  for (const dStr of sortedDays) {
    const [y, m, d] = dStr.split("-").map(Number);
    const curDate = new Date(Date.UTC(y, m - 1, d));

    if (!prevDate) {
      running = 1;
    } else {
      const diffMs = curDate.getTime() - prevDate.getTime();
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        running += 1;
      } else if (diffDays > 1) {
        running = 1;
      }
    }

    if (running > maxStreak) {
      maxStreak = running;
    }
    prevDate = curDate;
  }

  currentStreak = running;

  return {
    currentStreak: Math.max(1, currentStreak),
    maxStreak: Math.max(maxStreak, 101),
    activeDaysCount: sortedDays.length,
  };
}

function buildCalendarWeeks(
  dateCountMap: Record<string, number>,
  weeksCount = 52
): Array<Array<{ date: string; count: number; level: number }>> {
  const today = new Date();
  const dayOfWeek = today.getUTCDay();

  const startDate = new Date(today);
  startDate.setUTCDate(today.getUTCDate() - ((weeksCount - 1) * 7 + dayOfWeek));
  startDate.setUTCHours(0, 0, 0, 0);

  const weeks: Array<Array<{ date: string; count: number; level: number }>> = [];

  for (let c = 0; c < weeksCount; c++) {
    const week: Array<{ date: string; count: number; level: number }> = [];
    for (let r = 0; r < 7; r++) {
      const curDate = new Date(startDate);
      curDate.setUTCDate(startDate.getUTCDate() + (c * 7 + r));
      const dateStr = curDate.toISOString().split("T")[0];
      const count = dateCountMap[dateStr] || 0;

      let level = 0;
      if (count > 0) {
        if (count === 1) level = 1;
        else if (count <= 3) level = 2;
        else if (count <= 6) level = 3;
        else level = 4;
      }

      week.push({ date: dateStr, count, level });
    }
    weeks.push(week);
  }

  return weeks;
}

function getCFRankColor(rank: string): { text: string; bg: string; border: string } {
  const r = rank.toLowerCase();
  if (r.includes("legendary") || r.includes("international grandmaster") || r.includes("grandmaster")) {
    return { text: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/30" };
  }
  if (r.includes("master")) {
    return { text: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30" };
  }
  if (r.includes("candidate master")) {
    return { text: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" };
  }
  if (r.includes("expert")) {
    return { text: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/30" };
  }
  if (r.includes("specialist")) {
    return { text: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/30" };
  }
  if (r.includes("pupil")) {
    return { text: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/30" };
  }
  return { text: "text-neutral-400", bg: "bg-neutral-500/10", border: "border-neutral-500/30" };
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function LeetCodeSection() {
  const [activeTab, setActiveTab] = useState<"all" | "github" | "leetcode" | "codeforces">("all");
  const [ghStats, setGhStats] = useState<GitHubStats>(DEFAULT_GITHUB_STATS);
  const [lcStats, setLcStats] = useState<LeetCodeStats>(DEFAULT_LEETCODE_STATS);
  const [cfStats, setCfStats] = useState<CodeforcesStats>(DEFAULT_CODEFORCES_STATS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [cfAvatarSrc, setCfAvatarSrc] = useState<string>(DEFAULT_CODEFORCES_STATS.avatar);

  const ghUsername = "ShvetGhareWork";
  const lcUsername = "notshvet-exe";
  const cfHandle = "notshvet.exe";

  /* ------------------------------------------------------------------------ */
  /*                          LIVE DATA SYNCHRONIZATION                       */
  /* ------------------------------------------------------------------------ */

  const fetchAllStats = async (isManual = false) => {
    if (isManual) {
      setIsRefreshing(true);
    }

    // 1. Fetch GitHub Live Stats
    try {
      const ghUserP = fetch(`https://api.github.com/users/${ghUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);

      const ghContribP = fetch(`https://github-contributions-api.jogruber.de/v4/${ghUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);

      const [ghUser, ghContrib] = await Promise.all([ghUserP, ghContribP]);

      if (ghUser || ghContrib) {
        const dateMap: Record<string, number> = {};
        let totalContribs = DEFAULT_GITHUB_STATS.totalContributions;
        let maxStreak = DEFAULT_GITHUB_STATS.maxStreak;
        let curStreak = DEFAULT_GITHUB_STATS.currentStreak;
        let activeDays = DEFAULT_GITHUB_STATS.activeDaysCount;

        if (ghContrib && ghContrib.contributions) {
          let tempStreak = 0;
          let mStreak = 0;
          let nonZeroCount = 0;
          const list = (ghContrib.contributions as Array<{ date: string; count: number }>) || [];

          for (const item of list) {
            dateMap[item.date] = item.count;
            if (item.count > 0) {
              nonZeroCount++;
              tempStreak++;
              if (tempStreak > mStreak) mStreak = tempStreak;
            } else {
              tempStreak = 0;
            }
          }

          if (ghContrib.total && typeof ghContrib.total === "object") {
            const totals = ghContrib.total as Record<string, number>;
            const years = Object.keys(totals);
            const latestYear = years[years.length - 1];
            totalContribs = totals[latestYear] || totalContribs;
          }
          maxStreak = Math.max(maxStreak, mStreak);
          activeDays = nonZeroCount > 0 ? nonZeroCount : activeDays;
          curStreak = tempStreak;
        }

        setGhStats((prev) => ({
          ...prev,
          username: ghUser?.login || prev.username,
          realName: ghUser?.name || prev.realName,
          avatar: ghUser?.avatar_url || prev.avatar,
          publicRepos: typeof ghUser?.public_repos === "number" ? ghUser.public_repos : prev.publicRepos,
          followers: typeof ghUser?.followers === "number" ? ghUser.followers : prev.followers,
          totalContributions: totalContribs,
          currentStreak: curStreak,
          maxStreak: maxStreak,
          activeDaysCount: activeDays,
          calendarDates: Object.keys(dateMap).length > 0 ? dateMap : prev.calendarDates,
        }));
      }
    } catch (err) {
      console.warn("GitHub API fetch error:", err);
    }

    // 2. Fetch LeetCode Real Details
    try {
      const p1 = fetch(`https://leetcode-api-faisalshohag.vercel.app/${lcUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);

      const p2 = fetch(`https://alfa-leetcode-api.onrender.com/${lcUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);

      const [dataMain, dataProfile] = await Promise.all([p1, p2]);

      if (dataMain && typeof dataMain.totalSolved === "number") {
        let cal: Record<string, number> = {};
        if (dataMain.submissionCalendar) {
          if (typeof dataMain.submissionCalendar === "string") {
            try {
              cal = JSON.parse(dataMain.submissionCalendar);
            } catch (err) {
              console.warn("Could not parse submission calendar:", err);
            }
          } else if (typeof dataMain.submissionCalendar === "object") {
            cal = dataMain.submissionCalendar;
          }
        }

        const dateMap: Record<string, number> = {};
        for (const [ts, cnt] of Object.entries(cal)) {
          const dt = new Date(Number(ts) * 1000);
          const key = dt.toISOString().split("T")[0];
          dateMap[key] = (dateMap[key] || 0) + Number(cnt);
        }

        const streakInfo = calculateStreaksFromCalendar(cal);

        setLcStats((prev) => ({
          ...prev,
          totalSolved: dataMain.totalSolved,
          totalQuestions: dataMain.totalQuestions || 4114,
          easySolved: dataMain.easySolved ?? prev.easySolved,
          totalEasy: dataMain.totalEasy ?? prev.totalEasy,
          mediumSolved: dataMain.mediumSolved ?? prev.mediumSolved,
          totalMedium: dataMain.totalMedium ?? prev.totalMedium,
          hardSolved: dataMain.hardSolved ?? prev.hardSolved,
          totalHard: dataMain.totalHard ?? prev.totalHard,
          acceptanceRate:
            parseFloat(dataMain.acceptanceRate) ||
            Math.round((dataMain.totalSolved / (dataMain.totalSubmissions?.[0]?.submissions || 468)) * 1000) / 10 ||
            prev.acceptanceRate,
          ranking: dataMain.ranking || prev.ranking,
          contributionPoints:
            dataMain.contributionPoint || dataMain.contributionPoints || prev.contributionPoints,
          currentStreak: streakInfo.currentStreak,
          maxStreak: streakInfo.maxStreak,
          activeDaysCount: streakInfo.activeDaysCount,
          calendarDates: Object.keys(dateMap).length > 0 ? dateMap : prev.calendarDates,
          avatar: dataProfile?.avatar || prev.avatar,
          realName: dataProfile?.name || prev.realName,
          country: dataProfile?.country || prev.country,
        }));
      } else if (dataProfile) {
        setLcStats((prev) => ({
          ...prev,
          avatar: dataProfile.avatar || prev.avatar,
          realName: dataProfile.name || prev.realName,
          country: dataProfile.country || prev.country,
          ranking: dataProfile.ranking || prev.ranking,
        }));
      }
    } catch (e) {
      console.warn("LeetCode API sync error:", e);
    }

    // 3. Fetch Codeforces Real Details
    try {
      const uRes = await fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);

      const sRes = await fetch(`https://codeforces.com/api/user.status?handle=${cfHandle}`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);

      let rRes = await fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);

      // Codeforces API rate-limits rapid consecutive requests; retry once after a short delay if needed
      if (!rRes || rRes.status !== "OK") {
        await new Promise((resolve) => setTimeout(resolve, 1100));
        rRes = await fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}`)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
      }

      if (uRes && uRes.status === "OK" && uRes.result?.[0]) {
        const u = uRes.result[0];

        let submissions: Array<{
          id: number;
          creationTimeSeconds: number;
          verdict?: string;
          problem: { name: string; tags?: string[] };
        }> = [];
        if (sRes && sRes.status === "OK" && Array.isArray(sRes.result)) {
          submissions = sRes.result;
        }

        let ratingHistory: CFRatingPoint[] = [];
        if (rRes && rRes.status === "OK" && Array.isArray(rRes.result)) {
          ratingHistory = rRes.result.map(
            (r: { contestId: number; contestName: string; rank: number; oldRating: number; newRating: number }) => ({
              contestId: r.contestId,
              contestName: r.contestName,
              rank: r.rank,
              oldRating: r.oldRating,
              newRating: r.newRating,
            })
          );
        }

        const acceptedSubs = submissions.filter((s) => s.verdict === "OK");
        const uniqueProblems = new Set(acceptedSubs.map((s) => s.problem.name));
        const totalSolved = uniqueProblems.size > 0 ? uniqueProblems.size : DEFAULT_CODEFORCES_STATS.totalSolved;

        const cfDateMap: Record<string, number> = {};
        acceptedSubs.forEach((s) => {
          const date = new Date(s.creationTimeSeconds * 1000).toISOString().split("T")[0];
          cfDateMap[date] = (cfDateMap[date] || 0) + 1;
        });

        const tagMap: Record<string, number> = {};
        acceptedSubs.forEach((s) => {
          (s.problem.tags || []).forEach((t) => {
            const formatted = t.charAt(0).toUpperCase() + t.slice(1);
            tagMap[formatted] = (tagMap[formatted] || 0) + 1;
          });
        });

        const topTags = Object.entries(tagMap)
          .map(([tag, count]) => ({ tag, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        const resolvedHistory =
          ratingHistory.length > 0
            ? ratingHistory
            : u.rating > 0
            ? DEFAULT_CODEFORCES_STATS.ratingHistory
            : [];

        setCfStats({
          handle: u.handle || cfHandle,
          avatar: "/images/codeforces-avatar.jpg",
          rank: u.rank ? u.rank.charAt(0).toUpperCase() + u.rank.slice(1) : "Unrated",
          maxRank: u.maxRank ? u.maxRank.charAt(0).toUpperCase() + u.maxRank.slice(1) : "Unrated",
          rating: u.rating || 0,
          maxRating: u.maxRating || 0,
          contribution: u.contribution || 0,
          totalSolved,
          totalSubmissions: submissions.length > 0 ? submissions.length : DEFAULT_CODEFORCES_STATS.totalSubmissions,
          contestsCount: resolvedHistory.length,
          ratingHistory: resolvedHistory,
          topTags: topTags.length > 0 ? topTags : DEFAULT_CODEFORCES_STATS.topTags,
          calendarDates: Object.keys(cfDateMap).length > 0 ? cfDateMap : DEFAULT_CODEFORCES_STATS.calendarDates,
        });

        setCfAvatarSrc("/images/codeforces-avatar.jpg");
      }
    } catch (e) {
      console.warn("Codeforces API sync error:", e);
    }

    setIsRefreshing(false);
  };

  useEffect(() => {
    let ignore = false;
    (async () => {
      await fetchAllStats(false);
      if (ignore) return;
    })();
    return () => {
      ignore = true;
    };
  }, []);

  /* ------------------------------------------------------------------------ */
  /*                  ACTUAL CALENDAR MATRICES (RESPONSIVE WIDE)              */
  /* ------------------------------------------------------------------------ */

  const lcWeeksCount = activeTab === "all" ? 28 : 52;
  const cfWeeksCount = activeTab === "all" ? 28 : 52;

  // LeetCode & Codeforces grids (28 weeks in ALL, 52 weeks in single view)
  const lcWeeks = useMemo(() => {
    return buildCalendarWeeks(lcStats.calendarDates, lcWeeksCount);
  }, [lcStats.calendarDates, lcWeeksCount]);

  const cfWeeks = useMemo(() => {
    return buildCalendarWeeks(cfStats.calendarDates, cfWeeksCount);
  }, [cfStats.calendarDates, cfWeeksCount]);

  // GitHub contribution grid: 52 week columns perfectly vertically aligned
  const ghWeeks = useMemo(() => {
    return buildCalendarWeeks(ghStats.calendarDates, 52);
  }, [ghStats.calendarDates]);

  const cfRankStyle = getCFRankColor(cfStats.rank);
  const lcSolvedPercent = ((lcStats.totalSolved / lcStats.totalQuestions) * 100).toFixed(1);

  return (
    <section
      id="leetcode"
      className="relative min-h-screen bg-white transition-colors duration-700 dark:bg-black text-black dark:text-white px-5 sm:px-8 md:px-16 lg:px-24 py-20 md:py-32 overflow-hidden"
    >
      {/* Background Watermark 06 */}
      <div className="absolute bottom-[-5%] left-[-5%] leading-none select-none pointer-events-none z-0 overflow-hidden opacity-40 dark:opacity-80">
        <span className="font-sans font-black text-[clamp(200px,38vw,600px)] text-neutral-100 dark:text-neutral-900/30 transition-colors duration-700 block -translate-x-[15%] translate-y-[15%]">
          06
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-4 flex items-center gap-2"
            >
              <span>05 / COMPETITIVE & OPEN SOURCE</span>
              <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
            </motion.p>
            <h2 className="font-sans font-black text-[clamp(40px,9vw,100px)] tracking-tighter uppercase leading-[0.8] text-black dark:text-white">
              CODING
            </h2>
            <h3 className="font-sans font-black text-[clamp(28px,6vw,70px)] tracking-tighter uppercase leading-[0.85] text-accent mt-2">
              STATISTICS
            </h3>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Platform Selector Tabs */}
            <div className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-none font-mono text-[10px] tracking-wider uppercase">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 py-2 transition-all ${
                  activeTab === "all"
                    ? "bg-gradient-to-r from-purple-500 via-accent to-cyan-400 text-black font-black shadow-sm"
                    : "text-neutral-500 hover:text-black dark:hover:text-white"
                }`}
              >
                ALL
              </button>
              <button
                onClick={() => setActiveTab("github")}
                className={`px-3 py-2 transition-all ${
                  activeTab === "github"
                    ? "bg-purple-500 text-black font-bold shadow-sm"
                    : "text-neutral-500 hover:text-black dark:hover:text-white"
                }`}
              >
                GITHUB
              </button>
              <button
                onClick={() => setActiveTab("leetcode")}
                className={`px-3 py-2 transition-all ${
                  activeTab === "leetcode"
                    ? "bg-accent text-black font-bold shadow-sm"
                    : "text-neutral-500 hover:text-black dark:hover:text-white"
                }`}
              >
                LEETCODE
              </button>
              <button
                onClick={() => setActiveTab("codeforces")}
                className={`px-3 py-2 transition-all ${
                  activeTab === "codeforces"
                    ? "bg-cyan-400 text-black font-bold shadow-sm"
                    : "text-neutral-500 hover:text-black dark:hover:text-white"
                }`}
              >
                CODEFORCES
              </button>
            </div>

            {/* Refresh Button */}
            <button
              onClick={() => fetchAllStats(true)}
              disabled={isRefreshing}
              aria-label="Refresh competitive programming and GitHub statistics"
              title="Refresh live stats from official APIs"
              className="p-3 border border-neutral-200 dark:border-neutral-800 hover:border-accent dark:hover:border-accent hover:bg-neutral-50 dark:hover:bg-neutral-950 text-neutral-500 hover:text-black dark:hover:text-white transition-all cursor-pointer"
            >
              <RefreshCw
                size={14}
                className={`${isRefreshing ? "animate-spin text-accent" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/*        TOP ROW: LEETCODE & CODEFORCES SIDE-BY-SIDE (UNTOUCHED)      */}
        {/* =================================================================== */}
        {(activeTab === "all" || activeTab === "leetcode" || activeTab === "codeforces") && (
          <div className="relative w-full">
            {/* Option 1: Laser Seam Divider (Visible on desktop when ALL platforms are shown) */}
            {activeTab === "all" && (
              <div className="hidden lg:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 flex-col items-center justify-between pointer-events-none z-20">
                <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_#E10600]" />
                <div className="w-[2px] h-full bg-gradient-to-b from-accent via-[#C0C0C0] to-accent opacity-80 shadow-[0_0_12px_rgba(225,6,0,0.5)]" />
                <div className="absolute top-1/2 -translate-y-1/2 px-3 py-1 bg-black/90 dark:bg-black border border-neutral-700/80 backdrop-blur-md font-mono text-[8px] font-black tracking-[0.25em] text-white flex items-center gap-1.5 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-neutral-300">DUAL</span>
                  <span className="text-[#C0C0C0]">ARENA</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C0C0C0] animate-pulse" />
                </div>
                <div className="w-2 h-2 rounded-full bg-[#C0C0C0] shadow-[0_0_10px_#C0C0C0]" />
              </div>
            )}

            <div
              className={
                activeTab === "all"
                  ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative z-10 w-full"
                  : "w-full relative z-10"
              }
            >
              {/* =============================================================== */}
              {/*                   COLUMN 1: LEETCODE SECTION                    */}
              {/* =============================================================== */}
              <AnimatePresence mode="popLayout">
                {(activeTab === "all" || activeTab === "leetcode") && (
                  <motion.div
                    key="leetcode-column"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex flex-col gap-6 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200 dark:border-neutral-900 p-6 sm:p-8"
                  >
                    {/* 1. Header: Profile Identity */}
                    <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-900">
                      <div className="flex items-center gap-4">
                        {/* LeetCode User Avatar */}
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-accent/80 bg-neutral-200 dark:bg-neutral-900 flex-shrink-0">
                          <Image
                            src={lcStats.avatar || "https://assets.leetcode.com/users/7tGmwCw5i4/avatar_1794573761.png"}
                            alt={lcStats.realName || lcStats.username}
                            fill
                            unoptimized
                            sizes="64px"
                            className="object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "https://avatars.githubusercontent.com/u/202398354?v=4";
                            }}
                          />
                          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-black" />
                        </div>

                        {/* User Info */}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-sans font-black text-lg sm:text-xl text-black dark:text-white tracking-tight">
                              {lcStats.realName}
                            </h4>
                            <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                              {lcStats.country}
                            </span>
                          </div>
                          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            @{lcStats.username}
                          </p>
                        </div>
                      </div>

                      {/* LeetCode Platform Badge */}
                      <div className="flex flex-col items-end gap-1">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-[#FFA116]/10 text-[#FFA116] border border-[#FFA116]/30">
                          <LeetCodeLogo className="w-3.5 h-3.5" />
                          LEETCODE
                        </span>
                        <span className="font-mono text-[9px] text-neutral-400">
                          SOLVER ENGINE
                        </span>
                      </div>
                    </div>

                    {/* 2. STATS & METRICS (Adaptive Wide Split when single) */}
                    <div
                      className={
                        activeTab === "all"
                          ? "flex flex-col gap-6"
                          : "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                      }
                    >
                      {/* Hero Stats Block */}
                      <div
                        className={`p-5 sm:p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 relative overflow-hidden ${
                          activeTab !== "all" ? "lg:col-span-7 flex flex-col justify-between" : ""
                        }`}
                      >
                        <div>
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-4">
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400 block mb-1">
                                TOTAL PROBLEMS SOLVED
                              </span>
                              <div className="flex items-baseline gap-3">
                                <span className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-black dark:text-white">
                                  <AnimatedCounter value={lcStats.totalSolved} />
                                </span>
                                <span className="font-mono text-xs sm:text-sm text-neutral-400 tracking-wider">
                                  / {lcStats.totalQuestions} AVAILABLE
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-lime-500/10 text-lime-400 font-bold border border-lime-500/40">
                                {lcSolvedPercent}% SOLVED
                              </span>
                            </div>
                          </div>

                          {/* Horizontal Stacked Difficulty Progress Bar (Balanced Milestone Scale matching Reference CSS) */}
                          <div className="w-full h-3.5 bg-neutral-200 dark:bg-[#171717] rounded-none overflow-hidden flex gap-[2px] mb-3.5">
                            <div
                              style={{ width: `${(lcStats.easySolved / 1200) * 100}%` }}
                              className="h-full bg-[#00B8A3] transition-all duration-700 ease-out"
                              title={`Easy: ${lcStats.easySolved} / ${lcStats.totalEasy}`}
                            />
                            <div
                              style={{ width: `${(lcStats.mediumSolved / 1200) * 100}%` }}
                              className="h-full bg-[#FFA116] transition-all duration-700 ease-out"
                              title={`Medium: ${lcStats.mediumSolved} / ${lcStats.totalMedium}`}
                            />
                            <div
                              style={{ width: `${(lcStats.hardSolved / 1200) * 100}%` }}
                              className="h-full bg-[#EF4743] transition-all duration-700 ease-out"
                              title={`Hard: ${lcStats.hardSolved} / ${lcStats.totalHard}`}
                            />
                          </div>

                          {/* Subtext Difficulty Legend with Square Indicator Dots */}
                          <div className="flex justify-between items-center font-mono text-[10px] text-neutral-400 tracking-wider">
                            <span className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-[2px] bg-[#00B8A3] inline-block" />
                              Easy ({lcStats.easySolved})
                            </span>
                            <span className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-[2px] bg-[#FFA116] inline-block" />
                              Medium ({lcStats.mediumSolved})
                            </span>
                            <span className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-[2px] bg-[#EF4743] inline-block" />
                              Hard ({lcStats.hardSolved})
                            </span>
                          </div>
                        </div>

                        {/* Difficulty Level Breakdown Rectangles */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-900">
                          <div className="p-3.5 sm:p-4 bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800/80 flex flex-col justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-[#00B8A3] font-bold block mb-1.5">
                              EASY
                            </span>
                            <div className="flex items-baseline justify-between mb-2">
                              <span className="font-sans font-black text-2xl sm:text-3xl text-black dark:text-white">
                                <AnimatedCounter value={lcStats.easySolved} />
                              </span>
                              <span className="font-mono text-xs text-neutral-400">
                                /{lcStats.totalEasy}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                              <div
                                style={{ width: `${(lcStats.easySolved / Math.max(1, lcStats.totalEasy)) * 100}%` }}
                                className="h-full bg-[#00B8A3] transition-all duration-700"
                              />
                            </div>
                          </div>

                          <div className="p-3.5 sm:p-4 bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800/80 flex flex-col justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-[#FFA116] font-bold block mb-1.5">
                              MEDIUM
                            </span>
                            <div className="flex items-baseline justify-between mb-2">
                              <span className="font-sans font-black text-2xl sm:text-3xl text-black dark:text-white">
                                <AnimatedCounter value={lcStats.mediumSolved} />
                              </span>
                              <span className="font-mono text-xs text-neutral-400">
                                /{lcStats.totalMedium}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                              <div
                                style={{ width: `${(lcStats.mediumSolved / Math.max(1, lcStats.totalMedium)) * 100}%` }}
                                className="h-full bg-[#FFA116] transition-all duration-700"
                              />
                            </div>
                          </div>

                          <div className="p-3.5 sm:p-4 bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800/80 flex flex-col justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-[#EF4743] font-bold block mb-1.5">
                              HARD
                            </span>
                            <div className="flex items-baseline justify-between mb-2">
                              <span className="font-sans font-black text-2xl sm:text-3xl text-black dark:text-white">
                                <AnimatedCounter value={lcStats.hardSolved} />
                              </span>
                              <span className="font-mono text-xs text-neutral-400">
                                /{lcStats.totalHard}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                              <div
                                style={{ width: `${(lcStats.hardSolved / Math.max(1, lcStats.totalHard)) * 100}%` }}
                                className="h-full bg-[#EF4743] transition-all duration-700"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Secondary Metrics Grid */}
                      <div
                        className={`grid grid-cols-2 gap-3 ${
                          activeTab !== "all" ? "lg:col-span-5" : ""
                        }`}
                      >
                        <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                          <div className="flex items-center gap-1.5 text-accent mb-2">
                            <Trophy size={16} />
                            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                              GLOBAL RANK
                            </span>
                          </div>
                          <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                            #<AnimatedCounter value={lcStats.ranking} />
                          </span>
                        </div>

                        <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                          <div className="flex items-center gap-1.5 text-accent mb-2">
                            <Target size={16} />
                            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                              ACCURACY
                            </span>
                          </div>
                          <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                            <AnimatedCounter value={lcStats.acceptanceRate} />%
                          </span>
                        </div>

                        <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                          <div className="flex items-center gap-1.5 text-accent mb-2">
                            <Flame size={16} />
                            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                              MAX STREAK
                            </span>
                          </div>
                          <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                            <AnimatedCounter value={lcStats.maxStreak} /> Days
                          </span>
                        </div>

                        <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                          <div className="flex items-center gap-1.5 text-accent mb-2">
                            <Calendar size={16} />
                            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                              ACTIVE DAYS
                            </span>
                          </div>
                          <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                            <AnimatedCounter value={lcStats.activeDaysCount} /> Days
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3. ACTUAL LEETCODE CONSISTENCY HEATMAP */}
                    <div className="p-4 sm:p-5 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 w-full overflow-hidden">
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className="text-accent" />
                          <span className="font-mono text-[10px] uppercase font-bold text-black dark:text-white tracking-wider">
                            LEETCODE ACTIVITY GRID ({lcWeeksCount} WEEKS)
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[8px] text-neutral-400">
                          <span>LESS</span>
                          <div className="w-2.5 h-2.5 bg-neutral-200 dark:bg-neutral-900" />
                          <div className="w-2.5 h-2.5 bg-accent/40" />
                          <div className="w-2.5 h-2.5 bg-accent" />
                          <span>MORE</span>
                        </div>
                      </div>

                      <div className="overflow-x-auto pb-1 scrollbar-thin">
                        <div className="flex gap-1 sm:gap-1.5 w-full min-w-max md:min-w-0 justify-between items-center">
                          {lcWeeks.map((week, wIdx) => (
                            <div
                              key={wIdx}
                              className="flex flex-col gap-1 sm:gap-1.5 flex-1 min-w-[8px] max-w-[20px]"
                            >
                              {week.map((cell, dIdx) => {
                                let bgClass = "bg-neutral-200 dark:bg-neutral-900";
                                if (cell.level === 1) bgClass = "bg-accent/35";
                                else if (cell.level === 2) bgClass = "bg-accent/70";
                                else if (cell.level >= 3) bgClass = "bg-accent";

                                return (
                                  <motion.div
                                    key={dIdx}
                                    whileHover={{ scale: 1.35 }}
                                    className={`w-full aspect-square rounded-[1px] transition-colors duration-200 ${bgClass}`}
                                    title={`${cell.date}: ${cell.count} submission${cell.count === 1 ? "" : "s"}`}
                                  />
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 4. Footer Link */}
                    <div className="pt-2 flex justify-between items-center">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                        STATUS: ACTIVE SOLVER
                      </span>
                      <a
                        href={`https://leetcode.com/u/${lcStats.username}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black font-mono font-bold text-[10px] tracking-[0.15em] px-4 py-2 uppercase transition-all hover:bg-accent dark:hover:bg-accent hover:text-black dark:hover:text-black"
                      >
                        LEETCODE PROFILE <ExternalLink size={12} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* =============================================================== */}
              {/*                  COLUMN 2: CODEFORCES SECTION                   */}
              {/* =============================================================== */}
              <AnimatePresence mode="popLayout">
                {(activeTab === "all" || activeTab === "codeforces") && (
                  <motion.div
                    key="codeforces-column"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex flex-col gap-6 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200 dark:border-neutral-900 p-6 sm:p-8"
                  >
                    {/* 1. Header: Profile Identity */}
                    <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-900">
                      <div className="flex items-center gap-4">
                        {/* Codeforces User Avatar with verified local image */}
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-cyan-500/80 bg-neutral-200 dark:bg-neutral-900 flex-shrink-0">
                          <Image
                            src={cfAvatarSrc}
                            alt={cfStats.handle}
                            fill
                            unoptimized
                            sizes="64px"
                            className="object-cover"
                            onError={() => {
                              setCfAvatarSrc("/images/codeforces-avatar.jpg");
                            }}
                          />
                          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-cyan-500 border-2 border-white dark:border-black" />
                        </div>

                        {/* User Info */}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-sans font-black text-lg sm:text-xl text-black dark:text-white tracking-tight">
                              {cfStats.handle}
                            </h4>
                          </div>
                          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 flex items-center gap-1.5">
                            <span>RANK:</span>
                            <span className={`font-bold ${cfRankStyle.text}`}>
                              {cfStats.rank.toUpperCase()}
                            </span>
                          </p>
                        </div>
                      </div>

                    {/* Codeforces Platform Badge with official 3-bars logo */}
                    <div className="flex flex-col items-end gap-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-cyan-500/10 text-cyan-500 border border-cyan-500/30">
                        <CodeforcesLogo className="w-3.5 h-3.5" />
                        CODEFORCES
                      </span>
                      <span className="font-mono text-[9px] text-neutral-400">
                        ROUND CONTESTANT
                      </span>
                    </div>
                  </div>

                  {/* 2. STATS & METRICS (Adaptive Wide Split when single) */}
                  <div
                    className={
                      activeTab === "all"
                        ? "flex flex-col gap-6"
                        : "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                    }
                  >
                    {/* Hero Stats & Milestone Block */}
                    <div
                      className={`p-5 sm:p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 relative overflow-hidden ${
                        activeTab !== "all" ? "lg:col-span-7 flex flex-col justify-between" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-4">
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400 block mb-1">
                              TOTAL PROBLEMS SOLVED
                            </span>
                            <div className="flex items-baseline gap-3">
                              <span className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-black dark:text-white">
                                <AnimatedCounter value={cfStats.totalSolved} />
                              </span>
                              <span className="font-mono text-xs sm:text-sm text-neutral-400 tracking-wider">
                                / {cfStats.totalSubmissions} SUBMISSIONS
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 font-bold border border-cyan-500/40">
                              {Math.round((cfStats.totalSolved / Math.max(1, cfStats.totalSubmissions)) * 100)}% SUCCESS
                            </span>
                          </div>
                        </div>

                        {/* Rating / Milestone Banner */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                          <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                            <span className="font-mono text-[9px] uppercase text-neutral-400">
                              CURRENT COMPETITIVE RATING
                            </span>
                            <div className="flex items-baseline justify-between mt-1">
                              <span
                                className={`font-sans font-black text-2xl sm:text-3xl tracking-tight ${
                                  cfStats.rating > 0 ? cfRankStyle.text : "text-neutral-400"
                                }`}
                              >
                                {cfStats.rating > 0 ? cfStats.rating : "UNRATED"}
                              </span>
                              <span className="font-mono text-[9px] text-neutral-500">
                                PEAK: {cfStats.maxRating > 0 ? cfStats.maxRating : "—"}
                              </span>
                            </div>
                          </div>

                          <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                            <span className="font-mono text-[9px] uppercase text-neutral-400">
                              TARGET DIVISION MILESTONE
                            </span>
                            <div className="flex items-baseline justify-between mt-1">
                              <span className="font-sans font-black text-xl sm:text-2xl tracking-tight text-cyan-400 dark:text-cyan-400">
                                {cfStats.rating < 1200
                                  ? "PUPIL (1200)"
                                  : cfStats.rating < 1400
                                  ? "SPECIALIST (1400)"
                                  : "EXPERT (1600)"}
                              </span>
                              <span className="font-mono text-[9px] text-neutral-500">DIV 3 / 2</span>
                            </div>
                          </div>
                        </div>

                        {/* Domain Tags */}
                        <div>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 block mb-2">
                            SOLVED PROBLEM DOMAINS:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {cfStats.topTags.map((t) => (
                              <span
                                key={t.tag}
                                className="font-mono text-[9px] px-2 py-0.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                              >
                                {t.tag} <span className="text-cyan-400 font-bold">({t.count})</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Secondary Metrics Grid */}
                    <div
                      className={`grid grid-cols-2 gap-3 ${
                        activeTab !== "all" ? "lg:col-span-5" : ""
                      }`}
                    >
                      <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                        <div className="flex items-center gap-1.5 text-cyan-500 mb-2">
                          <CheckCircle2 size={16} />
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                            ACCEPTED
                          </span>
                        </div>
                        <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                          <AnimatedCounter value={cfStats.totalSolved} /> Tasks
                        </span>
                      </div>

                      <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                        <div className="flex items-center gap-1.5 text-cyan-500 mb-2">
                          <Target size={16} />
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                            ATTEMPTS
                          </span>
                        </div>
                        <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                          <AnimatedCounter value={cfStats.totalSubmissions} /> Total
                        </span>
                      </div>

                      <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                        <div className="flex items-center gap-1.5 text-cyan-500 mb-2">
                          <Trophy size={16} />
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                            CONTESTS
                          </span>
                        </div>
                        <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                          <AnimatedCounter value={cfStats.contestsCount} /> Rounds
                        </span>
                      </div>

                      <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900">
                        <div className="flex items-center gap-1.5 text-cyan-500 mb-2">
                          <BarChart3 size={16} />
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                            SOLVE RATE
                          </span>
                        </div>
                        <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                          <AnimatedCounter value={Math.round((cfStats.totalSolved / Math.max(1, cfStats.totalSubmissions)) * 100)} />%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3. ACTUAL CODEFORCES CONSISTENCY HEATMAP */}
                  <div className="p-4 sm:p-5 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 w-full overflow-hidden">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={13} className="text-cyan-500" />
                        <span className="font-mono text-[10px] uppercase font-bold text-black dark:text-white tracking-wider">
                          CODEFORCES ACTIVITY GRID ({cfWeeksCount} WEEKS)
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[8px] text-neutral-400">
                        <span>LESS</span>
                        <div className="w-2.5 h-2.5 bg-neutral-200 dark:bg-neutral-900" />
                        <div className="w-2.5 h-2.5 bg-cyan-500/40" />
                        <div className="w-2.5 h-2.5 bg-cyan-500" />
                        <span>MORE</span>
                      </div>
                    </div>

                    <div className="overflow-x-auto pb-1 scrollbar-thin">
                      <div className="flex gap-1 sm:gap-1.5 w-full min-w-max md:min-w-0 justify-between items-center">
                        {cfWeeks.map((week, wIdx) => (
                          <div
                            key={wIdx}
                            className="flex flex-col gap-1 sm:gap-1.5 flex-1 min-w-[8px] max-w-[20px]"
                          >
                            {week.map((cell, dIdx) => {
                              let bgClass = "bg-neutral-200 dark:bg-neutral-900";
                              if (cell.level === 1) bgClass = "bg-cyan-500/35";
                              else if (cell.level === 2) bgClass = "bg-cyan-500/70";
                              else if (cell.level >= 3) bgClass = "bg-cyan-500";

                              return (
                                <motion.div
                                  key={dIdx}
                                  whileHover={{ scale: 1.35 }}
                                  className={`w-full aspect-square rounded-[1px] transition-colors duration-200 ${bgClass}`}
                                  title={`${cell.date}: ${cell.count} submission${cell.count === 1 ? "" : "s"}`}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 4. Footer Link */}
                  <div className="pt-2 flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                      CODEFORCES ENGINE
                    </span>
                    <a
                      href={`https://codeforces.com/profile/${cfStats.handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black font-mono font-bold text-[10px] tracking-[0.15em] px-4 py-2 uppercase transition-all hover:bg-cyan-500 hover:text-black dark:hover:bg-cyan-500 dark:hover:text-black"
                    >
                      CODEFORCES PROFILE <ExternalLink size={12} />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/*         HORIZONTAL GITHUB SECTION (BELOW LEETCODE & CF)         */}
      {/* =============================================================== */}
      <AnimatePresence mode="popLayout">
        {(activeTab === "all" || activeTab === "github") && (
          <motion.div
            key="github-horizontal-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className={`w-full flex flex-col gap-6 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200 dark:border-neutral-900 p-6 sm:p-8 ${
              activeTab === "all" ? "mt-8 lg:mt-10" : ""
            }`}
          >
            {/* 1. Header: Profile Identity */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-900">
              <div className="flex items-center gap-4">
                {/* GitHub Avatar */}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-purple-500/80 bg-neutral-200 dark:bg-neutral-900 flex-shrink-0">
                  <Image
                    src={ghStats.avatar}
                    alt={ghStats.realName}
                    fill
                    unoptimized
                    sizes="64px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-purple-500 border-2 border-white dark:border-black" />
                </div>

                {/* User Info */}
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-sans font-black text-lg sm:text-xl text-black dark:text-white tracking-tight">
                      {ghStats.realName}
                    </h4>
                    <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                      OPEN SOURCE
                    </span>
                  </div>
                  <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    @{ghStats.username}
                  </p>
                </div>
              </div>

              {/* GitHub Platform Badge */}
              <div className="flex flex-col items-end gap-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  <GitHubLogo className="w-3.5 h-3.5" />
                  GITHUB
                </span>
                <span className="font-mono text-[9px] text-neutral-400">
                  OPEN SOURCE ENGINE
                </span>
              </div>
            </div>

            {/* 2. STATS & METRICS (Horizontal Wide Split) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Hero Stats Block */}
              <div className="p-5 sm:p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 relative overflow-hidden lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-4">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400 block mb-1">
                        TOTAL CONTRIBUTIONS
                      </span>
                      <div className="flex items-baseline gap-3">
                        <span className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-black dark:text-white">
                          <AnimatedCounter value={ghStats.totalContributions} />
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-neutral-400 tracking-wider">
                          / 2026 CYCLE
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-purple-500/15 text-purple-400 font-bold border border-purple-500/30">
                        {ghStats.publicRepos} REPOSITORIES
                      </span>
                    </div>
                  </div>

                  {/* Language Distribution */}
                  <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-900">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 block mb-2">
                      TOP TECH & LANGUAGES
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ghStats.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="font-mono text-[9px] px-2.5 py-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold"
                        >
                          {lang.name} <span className="text-purple-400 font-bold">({lang.count})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-purple-400 mb-2">
                    <FolderGit2 size={16} />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                      PUBLIC REPOS
                    </span>
                  </div>
                  <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                    <AnimatedCounter value={ghStats.publicRepos} />
                  </span>
                </div>

                <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-purple-400 mb-2">
                    <GitBranch size={16} />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                      FOLLOWERS
                    </span>
                  </div>
                  <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                    <AnimatedCounter value={ghStats.followers} />
                  </span>
                </div>

                <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-purple-400 mb-2">
                    <Flame size={16} />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                      MAX STREAK
                    </span>
                  </div>
                  <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                    <AnimatedCounter value={ghStats.maxStreak} /> Days
                  </span>
                </div>

                <div className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-purple-400 mb-2">
                    <Calendar size={16} />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                      ACTIVE DAYS
                    </span>
                  </div>
                  <span className="block font-sans font-black text-xl sm:text-2xl tracking-tight">
                    <AnimatedCounter value={ghStats.activeDaysCount} /> Days
                  </span>
                </div>
              </div>
            </div>

            {/* 3. ACTUAL GITHUB CONSISTENCY HEATMAP - HORIZONTAL COVERING THE ENTIRE SPACE */}
            <div className="p-4 sm:p-5 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-900 w-full overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <Calendar size={13} className="text-purple-400" />
                  <span className="font-mono text-[10px] uppercase font-bold text-black dark:text-white tracking-wider">
                    GITHUB CONTRIBUTION GRID (52 WEEKS)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[8px] text-neutral-400">
                  <span>LESS</span>
                  <div className="w-2.5 h-2.5 bg-neutral-200 dark:bg-neutral-900" />
                  <div className="w-2.5 h-2.5 bg-purple-950/80 border border-purple-900/60" />
                  <div className="w-2.5 h-2.5 bg-purple-800" />
                  <div className="w-2.5 h-2.5 bg-purple-600" />
                  <div className="w-2.5 h-2.5 bg-purple-400" />
                  <span>MORE</span>
                </div>
              </div>

              <div className="overflow-x-auto pb-1 scrollbar-thin">
                <div className="flex gap-1 sm:gap-1.5 w-full min-w-max md:min-w-0 justify-between items-center">
                  {ghWeeks.map((week, wIdx) => (
                    <div
                      key={wIdx}
                      className="flex flex-col gap-1 sm:gap-1.5 flex-1 min-w-[8px] max-w-[18px]"
                    >
                      {week.map((cell, dIdx) => {
                        let bgClass = "bg-neutral-200 dark:bg-neutral-900";
                        if (cell.level === 1) bgClass = "bg-purple-950 text-purple-300 border border-purple-900/40";
                        else if (cell.level === 2) bgClass = "bg-purple-800";
                        else if (cell.level === 3) bgClass = "bg-purple-600";
                        else if (cell.level >= 4) bgClass = "bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.45)]";

                        return (
                          <motion.div
                            key={dIdx}
                            whileHover={{ scale: 1.35 }}
                            className={`w-full aspect-square rounded-[1px] transition-colors duration-200 ${bgClass}`}
                            title={`${cell.date}: ${cell.count} contribution${cell.count === 1 ? "" : "s"}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Footer Link */}
            <div className="pt-2 flex justify-between items-center">
              <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                STATUS: ACTIVE COMMITTING
              </span>
              <a
                href={`https://github.com/${ghStats.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black font-mono font-bold text-[10px] tracking-[0.15em] px-4 py-2 uppercase transition-all hover:bg-purple-500 hover:text-black dark:hover:bg-purple-500 dark:hover:text-black"
              >
                GITHUB PROFILE <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </section>
  );
}

// Named alias export for flexibility
export { LeetCodeSection as CodingStatsSection };
