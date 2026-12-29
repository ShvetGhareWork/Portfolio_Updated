const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const sharp = require("c:\\Portfolio_Updated\\node_modules\\sharp");

const OUT_DIR = "c:\\Portfolio_Updated\\public\\projects\\videos";
const SCRATCH_BASE =
  "C:\\Users\\ghare\\.gemini\\antigravity\\brain\\65ddceb1-5c8c-481d-92e2-bea48a67ac25\\scratch";

fs.mkdirSync(OUT_DIR, { recursive: true });

const WIDTH = 1280;
const HEIGHT = 800;
const FPS = 30;
const DURATION = 10;
const TOTAL_FRAMES = FPS * DURATION;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

const PROJECTS = [
  {
    id: "sonance",
    title: "Sonance",
    subtitle: "Keyless Desktop Music Player · Java 21 + Electron",
    streamTitle: "HTTP RANGE BYTE-STREAM · ZERO THIRD-PARTY API KEYS",
    streamRight: "SQLITE · FLYWAY · YT-DLP FALLBACK",
    footer: "Java 21 · Spring Boot 3 · React · TypeScript · Electron · SQLite",
    phases: [
      { text: "READY · ELECTRON SHELL", accent: "#2563EB", bg: "#EFF6FF", card: 0 },
      { text: "SEEK · HTTP 206 RANGE PROXY", accent: "#059669", bg: "#ECFDF5", card: 1 },
      { text: "IMPORT · SSE PLAYLIST STREAM", accent: "#D97706", bg: "#FFFBEB", card: 2 },
      { text: "SYNCED · SQLITE PERSISTED", accent: "#059669", bg: "#ECFDF5", card: 3 },
    ],
    cards: (t, phaseIdx) => [
      { step: "01 · DESKTOP UI", name: "Electron", sub: "Cinematic player", badge: "REACT + TS" },
      { step: "02 · AUDIO PROXY", name: "Range Proxy", sub: phaseIdx === 1 ? "206 Partial · 12ms" : "Instant byte seek", badge: "JAVA 21" },
      { step: "03 · IMPORTER", name: "SSE Stream", sub: phaseIdx === 2 ? "Importing 42/42" : "Spotify &amp; YouTube", badge: "LIVE EVENTS" },
      { step: "04 · LIBRARY", name: "SQLite DB", sub: "Lyrics + metadata", badge: "PERSISTENT" },
    ],
    waveY: (ratio, t, phaseIdx) => {
      const amp = phaseIdx === 1 ? 38 : phaseIdx === 2 ? 28 : 16;
      return 615 - Math.abs(Math.sin(ratio * 18 - t * 4.5)) * amp - Math.cos(ratio * 9 + t * 2) * 8;
    },
  },
  {
    id: "atlas",
    title: "Atlas",
    subtitle: "Supply Chain &amp; Logistics Microservices",
    streamTitle: "KAFKA DISTRIBUTED EVENT STREAM · SAGA ORCHESTRATION",
    streamRight: "5 SERVICES · AWS EKS + FASTAPI",
    footer: "Java 21 · Spring Boot · Apache Kafka · Redis · FastAPI · Kubernetes · Zipkin",
    phases: [
      { text: "INGRESS · API GATEWAY", accent: "#2563EB", bg: "#EFF6FF", card: 0 },
      { text: "SAGA · ORDER &amp; INVENTORY", accent: "#D97706", bg: "#FFFBEB", card: 1 },
      { text: "STREAM · KAFKA HA BUS", accent: "#059669", bg: "#ECFDF5", card: 2 },
      { text: "TRACED · ZIPKIN + PROMETHEUS", accent: "#059669", bg: "#ECFDF5", card: 3 },
    ],
    cards: (t, phaseIdx) => [
      { step: "01 · EDGE", name: "API Gateway", sub: "JWT + rate limit", badge: "ROUTING" },
      { step: "02 · WORKFLOW", name: "SAGA Engine", sub: phaseIdx === 1 ? "Tx step 3/3 OK" : "Order + Inventory", badge: "COMPENSATING" },
      { step: "03 · BROKER", name: "Apache Kafka", sub: "Multi-partition HA", badge: "ASYNC BUS" },
      { step: "04 · OBSERVE", name: "Zipkin + Prom", sub: "ETA ML + Traces", badge: "OBSERVABLE" },
    ],
    waveY: (ratio, t, phaseIdx) => {
      const amp = phaseIdx === 2 ? 34 : 20;
      return 615 - Math.sin(ratio * 12 - t * 3.8) * amp - Math.cos(ratio * 22 - t * 5) * 8;
    },
  },
  {
    id: "ticketizer",
    title: "Ticketizer",
    subtitle: "High-Concurrency Distributed Booking Engine",
    streamTitle: "REDIS ATOMIC LUA SEAT LOCKS · 10,000+ CONCURRENT REQUESTS",
    streamRight: "0 OVERSELLING · SUB-15MS LOCK",
    footer: "Java 21 · Spring Boot · Next.js 15 · Redis Lua · Apache Kafka · PostgreSQL",
    phases: [
      { text: "BURST · 10,000+ REQS/SEC", accent: "#DC2626", bg: "#FEF2F2", card: 0 },
      { text: "LOCKED · REDIS LUA ATOMIC", accent: "#D97706", bg: "#FFFBEB", card: 1 },
      { text: "VERIFIED · HMAC-SHA256", accent: "#2563EB", bg: "#EFF6FF", card: 2 },
      { text: "ISSUED · 0 OVERSELL + QR", accent: "#059669", bg: "#ECFDF5", card: 3 },
    ],
    cards: (t, phaseIdx) => [
      { step: "01 · INGRESS", name: "Flash Traffic", sub: phaseIdx === 0 ? "10,420 reqs/sec" : "Seat contention", badge: "HIGH LOAD" },
      { step: "02 · SEAT LOCK", name: "Redis Lua", sub: "Single-trip atomic", badge: "SUB-15MS" },
      { step: "03 · PAYMENT", name: "HMAC Webhook", sub: "Idempotent SHA-256", badge: "RAZORPAY" },
      { step: "04 · FULFILL", name: "Kafka + QR", sub: "0 double-bookings", badge: "0 OVERSELL" },
    ],
    waveY: (ratio, t, phaseIdx) => {
      const spike = phaseIdx === 0 ? Math.exp(-Math.pow((ratio - 0.35) / 0.16, 2)) * 55 : 0;
      return 620 - spike - Math.abs(Math.sin(ratio * 15 - t * 4)) * 18;
    },
  },
  {
    id: "zerogrid",
    title: "ZeroGrid",
    subtitle: "Autonomous Off-Grid Disaster Rescue Mesh",
    streamTitle: "BLE 5.0 / WI-FI DIRECT P2P MESH · ZERO CELLULAR INFRASTRUCTURE",
    streamRight: "AWS ECS FARGATE · AMAZON BEDROCK",
    footer: "Android BLE 5.0 · Wi-Fi Direct · AWS Fargate · Bedrock AI · Next.js · TypeScript",
    phases: [
      { text: "OFFLINE · ZERO CELL SIGNAL", accent: "#DC2626", bg: "#FEF2F2", card: 0 },
      { text: "MESH · BLE 5.0 MULTI-HOP", accent: "#D97706", bg: "#FFFBEB", card: 1 },
      { text: "UPLINK · AWS ECS FARGATE", accent: "#2563EB", bg: "#EFF6FF", card: 2 },
      { text: "TRIAGED · BEDROCK SOS AI", accent: "#059669", bg: "#ECFDF5", card: 3 },
    ],
    cards: (t, phaseIdx) => [
      { step: "01 · EDGE", name: "BLE 5.0 Mesh", sub: "Peer-to-peer beacon", badge: "OFF-GRID" },
      { step: "02 · RELAY", name: "Store &amp; Forward", sub: phaseIdx === 1 ? "Hop 3 -&gt; Uplink" : "Wi-Fi Direct sync", badge: "DECENTRALIZED" },
      { step: "03 · CLOUD", name: "ECS Fargate", sub: "Batched SOS ingest", badge: "AWS CLOUD" },
      { step: "04 · DISPATCH", name: "Bedrock AI", sub: "Medical urgency rank", badge: "RESCUE TRIAGE" },
    ],
    waveY: (ratio, t, phaseIdx) => {
      const pulse = Math.exp(-Math.pow(((ratio - ((t * 0.25) % 1)) * 6), 2)) * 42;
      return 620 - pulse - Math.sin(ratio * 14 - t * 2.5) * 10;
    },
  },
];

function buildSvg(proj, t) {
  const phaseIdx = Math.min(3, Math.floor((t / DURATION) * 4));
  const phase = proj.phases[phaseIdx];
  const cards = proj.cards(t, phaseIdx);
  const pulseX = lerp(210, 1070, (t % 3.0) / 3.0);

  const wavePts = [];
  for (let i = 0; i <= 52; i++) {
    const ratio = i / 52;
    const x = 110 + ratio * 1060;
    const y = Math.max(505, Math.min(648, proj.waveY(ratio, t, phaseIdx)));
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const wavePath = `M ${wavePts.join(" L ")}`;
  const areaPath = `${wavePath} L 1170,655 L 110,655 Z`;
  const progressW = ((t / DURATION) * 1280).toFixed(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#0F172A" fill-opacity="0.08" />
    </pattern>
    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${phase.accent}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${phase.accent}" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="#F6F8FB" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#dots)" />

  <!-- Header -->
  <text x="84" y="68" fill="#0F172A" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700">${proj.title}</text>
  <text x="84" y="96" fill="#64748B" font-family="Consolas, monospace" font-size="15">${proj.subtitle}</text>

  <rect x="850" y="38" width="346" height="44" rx="22" fill="${phase.bg}" stroke="${phase.accent}" stroke-opacity="0.4" stroke-width="1.5" />
  <circle cx="876" cy="60" r="5.5" fill="${phase.accent}" />
  <text x="894" y="65" fill="${phase.accent}" font-family="Consolas, monospace" font-size="13.5" font-weight="700">${phase.text}</text>

  <!-- Conduit -->
  <line x1="210" y1="280" x2="1070" y2="280" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="6 6" />
  <circle cx="${pulseX.toFixed(1)}" cy="280" r="7.5" fill="${phase.accent}" />

  <!-- 4 Cards -->
  ${cards
    .map((c, idx) => {
      const x = 84 + idx * 282;
      const focused = idx === phase.card;
      const stroke = focused ? phase.accent : "#E2E8F0";
      const sw = focused ? "2" : "1.2";
      const y = focused ? 168 : 175;
      return `
      <g>
        <rect x="${x}" y="${y}" width="266" height="210" rx="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="${sw}" />
        <text x="${x + 22}" y="${y + 34}" fill="#64748B" font-family="Consolas, monospace" font-size="12" letter-spacing="1.2">${c.step}</text>
        <text x="${x + 22}" y="${y + 82}" fill="#0F172A" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="700">${c.name}</text>
        <text x="${x + 22}" y="${y + 118}" fill="#334155" font-family="Consolas, monospace" font-size="14.5">${c.sub}</text>
        <rect x="${x + 22}" y="${y + 154}" width="146" height="28" rx="14" fill="${focused ? phase.bg : "#F8FAFC"}" stroke="${focused ? phase.accent : "#E2E8F0"}" stroke-width="1" />
        <text x="${x + 95}" y="${y + 172}" text-anchor="middle" fill="${focused ? phase.accent : "#475569"}" font-family="Consolas, monospace" font-size="11" font-weight="600">${c.badge}</text>
      </g>`;
    })
    .join("")}

  <!-- Bottom Stream Panel -->
  <rect x="84" y="445" width="1112" height="285" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5" />
  <text x="112" y="485" fill="#64748B" font-family="Consolas, monospace" font-size="12.5" letter-spacing="1">${proj.streamTitle}</text>
  <text x="1168" y="485" text-anchor="end" fill="#2563EB" font-family="Consolas, monospace" font-size="12.5" font-weight="600">${proj.streamRight}</text>

  <path d="${areaPath}" fill="url(#areaGrad)" />
  <path d="${wavePath}" fill="none" stroke="${phase.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

  <line x1="112" y1="672" x2="1168" y2="672" stroke="#E2E8F0" stroke-width="1" />
  <text x="112" y="704" fill="#64748B" font-family="Consolas, monospace" font-size="13.5">${proj.footer}</text>

  <rect x="0" y="794" width="1280" height="6" fill="#E2E8F0" />
  <rect x="0" y="794" width="${progressW}" height="6" fill="${phase.accent}" />
</svg>`;
}

(async () => {
  for (const proj of PROJECTS) {
    const framesDir = path.join(SCRATCH_BASE, `${proj.id}_frames`);
    fs.mkdirSync(framesDir, { recursive: true });
    console.log(`Rendering ${proj.id}...`);
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const svg = buildSvg(proj, f / FPS);
      await sharp(Buffer.from(svg))
        .png()
        .toFile(path.join(framesDir, `frame_${String(f).padStart(4, "0")}.png`));
    }
    const outMp4 = path.join(OUT_DIR, `${proj.id}.mp4`);
    const res = spawnSync(
      "ffmpeg",
      [
        "-y",
        "-framerate",
        String(FPS),
        "-i",
        path.join(framesDir, "frame_%04d.png"),
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "20",
        "-movflags",
        "+faststart",
        outMp4,
      ],
      { stdio: "inherit" }
    );
    if (res.status !== 0) process.exit(res.status || 1);
    console.log(`Generated ${outMp4}`);
  }
})();
