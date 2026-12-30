import type { Project, Experience, Education, Article, SkillCategory } from "./types";

export const projects: Project[] = [
  {
    section: "IMPLEMENTATION",
    slug: "medicore",
    category: "DISTRIBUTED SYSTEMS",
    title: "Self-Healing Microservice Architecture",
    description: "Fault-tolerant microservice architecture featuring automated fault detection, health monitoring, dynamic rerouting, and self-healing mechanisms.",
    technologies: ["Spring Boot", "Docker", "Kafka", "Redis", "Resilience4j", "Java"],
    year: "2026",
    image: "/projects/self-healing.webp",
    previewVideo: "/projects/videos/medicore.mp4",
    archImage: "/projects/arch/MediCore.gif",
    href: "https://github.com/ShvetGhareWork/Self-Healing-Microservice-Architecture",
    theme: "lime",
    idea: {
      pitch: "An autonomous backend platform that continuously monitors microservice health and resolves cascading failures before users notice.",
      whyItWasMade: "In distributed applications, when a downstream service fails under heavy traffic, it often triggers catastrophic cascading failures across the whole ecosystem. This was built to prove that services can autonomously recover and reroute traffic without manual intervention.",
      problemSolved: "Eliminates unplanned service outages, reduces mean time to recovery (MTTR), and prevents single-point-of-failure bottlenecks across distributed nodes."
    },
    implementation: {
      architecture: "Decoupled microservice topology using Spring Boot, Apache Kafka for event-driven telemetry, and Redis for distributed state registry.",
      systemDesignHighlights: [
        "Resilience4j Circuit Breaker and Rate Limiter integration with fallback routing",
        "Kafka health-event bus to isolate failing services and trigger recovery workers",
        "Redis-backed dynamic routing table updated in real time upon heartbeat loss",
        "Containerized health orchestrator monitoring service telemetry and auto-restarting degraded instances"
      ],
      reliabilityScalability: "Designed for high fault tolerance with graceful degradation, zero cascading thread exhaustion, and sub-second failover transition times."
    }
  },
  {
    section: "IMPLEMENTATION",
    category: "SYSTEMS & AI",
    title: "Atlas",
    description: "Event-driven microservices platform for supply chain & logistics — built with Spring Boot, Apache Kafka, Redis, and Python FastAPI. Features async order processing, AI-powered delivery prediction, JWT security, CI/CD via GitHub Actions, and Kubernetes deployment on AWS EKS.",
    technologies: ["Spring Boot", "Apache Kafka", "Redis", "FastAPI", "Python", "Kubernetes", "AWS EKS", "JWT", "GitHub Actions"],
    year: "2026",
    image: "/projects/atlas.webp",
    previewVideo: "/projects/videos/atlas-film.mp4",
    archImage: "/projects/arch/atlas.gif",
    href: "https://github.com/ShvetGhareWork/Atlas",
    theme: "cyan",
    idea: {
      pitch: "An enterprise-grade logistics and supply chain engine providing continuous end-to-end package tracking and predictive delivery intelligence.",
      whyItWasMade: "Logistics systems frequently suffer from siloed tracking data, delayed status updates, and unpredictable arrival estimates, causing massive operational friction for warehouses and delivery fleets.",
      problemSolved: "Replaces fragmented tracking pipelines with unified real-time event streaming and AI-driven route and delay forecasting."
    },
    implementation: {
      architecture: "Polyglot event-driven microservices architecture deploying Java Spring Boot for transactional logistics logic and Python FastAPI for predictive ML processing.",
      systemDesignHighlights: [
        "Kafka distributed message broker orchestrating status change events across warehouses, drivers, and consumers",
        "Redis caching layer for high-frequency tracking lookups and sub-millisecond query responses",
        "Containerized deployments managed on AWS EKS Kubernetes clusters with horizontal pod autoscaling",
        "Automated CI/CD build and verification pipelines using GitHub Actions"
      ],
      reliabilityScalability: "Elastic autoscaling across Kubernetes pods, partitioned Kafka queues for parallel consumer processing, and resilient multi-service isolation."
    }
  },
  {
    section: "IMPLEMENTATION",
    category: "DISTRIBUTED SYSTEMS",
    title: "Ticketizer",
    description: "High-concurrency distributed ticket engine featuring Spring Boot, Redis Lua locks, Kafka streams, JWT auth, Razorpay payments, and inline QR generation.",
    technologies: ["Spring Boot", "Redis", "Kafka", "JWT", "Razorpay", "Java", "Lua"],
    year: "2026",
    image: "/projects/ticketizer.webp",
    previewVideo: "/projects/videos/ticketizer.mp4",
    archImage: "/projects/arch/ticketizer.gif",
    href: "https://github.com/ShvetGhareWork/Ticketizer",
    theme: "cyan",
    idea: {
      pitch: "A high-throughput ticket reservation engine built to handle high-demand flash sales without overbooking or race conditions.",
      whyItWasMade: "During high-traffic ticketing events (concerts, transit, conventions), hundreds of users frequently try to book the exact same seat at the exact same millisecond. Traditional databases choke under this concurrency, causing double bookings and frustrated customers.",
      problemSolved: "Guarantees absolute zero double-booking, enforces temporary reservation expiration timers, and ensures seamless, fair seat allocations."
    },
    implementation: {
      architecture: "High-concurrency distributed reservation pipeline combining Spring Boot, Redis Lua atomic script execution, and Kafka asynchronous event streaming.",
      systemDesignHighlights: [
        "Redis Lua atomic scripts to check and lock seat availability in a single round-trip without database row contention",
        "Kafka topic partitions to decouple high-volume payment processing and asynchronous QR generation from the write path",
        "HMAC-SHA256 signature verification for idempotent payment webhook handling",
        "JWT-authenticated stateless user sessions and distributed lock TTL expiration for abandoned carts"
      ],
      reliabilityScalability: "Handles burst traffic spikes by offloading transactional state to in-memory Redis locks, ensuring sub-15ms reservation confirmation and zero seat over-allocation."
    }
  },
  {
    section: "IMPLEMENTATION",
    slug: "sonance",
    category: "DESKTOP & BACKEND",
    title: "Sonance",
    description:
      "Keyless cinematic Windows desktop music player powered by a Java 21 Spring Boot backend with HTTP Range proxy seeking and SSE playlist import.",
    technologies: ["Java 21", "Spring Boot", "React", "TypeScript", "Electron", "SQLite"],
    year: "2026",
    image: "/projects/sonance.webp",
    previewVideo: "/projects/videos/sonance.mp4",
    archImage: "/projects/arch/sonance.gif",
    href: "https://github.com/ShvetGhareWork",
    idea: {
      pitch:
        "A desktop music player that streams audio without third-party API keys while preserving fast seeking and local library state.",
      whyItWasMade:
        "Streaming desktop players often break when external API quotas expire or lack smooth range-based seeking across variable audio sources.",
      problemSolved:
        "Provides keyless audio streaming via an HTTP Range proxy, automatic stream URL recovery with yt-dlp fallback, and persistent SQLite state.",
    },
    implementation: {
      architecture:
        "Electron desktop shell backed by a local Java 21 Spring Boot service handling HTTP Range proxying, SSE import streams, and SQLite persistence.",
      systemDesignHighlights: [
        "HTTP Range proxy enabling instant audio seeking without external API keys",
        "Automatic stream URL recovery with yt-dlp fallback",
        "Spotify and YouTube playlist import with real-time Server-Sent Events (SSE) progress",
        "Fuzzy-scoring song matcher, synced lyrics, and persistent SQLite library state",
      ],
      reliabilityScalability:
        "Resilient stream recovery and local SQLite persistence keep playback responsive across network hiccups.",
    },
  },
  {
    section: "IMPLEMENTATION",
    category: "SYSTEMS & AI",
    title: "ZeroGrid",
    description: "Autonomous off-grid rescue coordination engine engineered for extreme Indian monsoons — powered by Native Android BLE 5.0 / Wi-Fi Direct P2P mesh and AWS ECS Fargate running Amazon Bedrock AI.",
    technologies: ["Android BLE 5.0", "Wi-Fi Direct", "AWS Fargate", "Bedrock AI", "Next.js", "TypeScript"],
    year: "2026",
    image: "/projects/zerogrid.webp",
    previewVideo: "/projects/videos/zerogrid.mp4",
    archImage: "/projects/arch/zerogrid.gif",
    href: "https://master.dyb9dpeoxofx1.amplifyapp.com/",
    liveUrl: "https://master.dyb9dpeoxofx1.amplifyapp.com/",
    theme: "lime",
    idea: {
      pitch: "A decentralized off-grid disaster rescue coordinator that transmits emergency distress beacons even when cellular towers and power grids are destroyed.",
      whyItWasMade: "During severe monsoons and floods across India, cellular towers and electrical grids frequently fail, leaving affected residents completely stranded without communication. ZeroGrid was created to turn ordinary consumer smartphones into an ad-hoc emergency communications network.",
      problemSolved: "Enables life-critical SOS messaging, location sharing, and rescue coordination across zero-connectivity disaster zones."
    },
    implementation: {
      architecture: "Hybrid edge-and-cloud architecture: peer-to-peer mobile mesh networks at the edge coupled with cloud ingestion and generative AI triage.",
      systemDesignHighlights: [
        "Multi-hop decentralized mesh networking using Native Android BLE 5.0 and Wi-Fi Direct",
        "Store-and-forward routing protocol: messages propagate hop-by-hop until any device reaches a live internet connection",
        "AWS ECS Fargate ingestion engine that processes incoming batched packets",
        "Amazon Bedrock AI classification engine to categorize SOS distress messages by medical urgency and triage rescue priorities"
      ],
      reliabilityScalability: "Operates with 100% offline edge availability, zero single point of network failure, and automatic cloud sync once uplinks are discovered."
    }
  },
  { 
    section: "IMPLEMENTATION",
    category: "LMS & EDUCATION", 
    title: "EduAble", 
    description: "Specially-abled learning platform with an automated FFmpeg captioning pipeline (n8n) and secure JWT-based video streaming.", 
    technologies: ["Next.js", "n8n", "FFmpeg", "JWT", "MongoDB"],
    year: "2026", 
    image: "/projects/edu-able.webp",
    previewVideo: "/projects/videos/eduable.mp4",
    archImage: "/projects/arch/EduAble.gif",
    href: "https://edu-able.vercel.app/",
    liveUrl: "https://edu-able.vercel.app/",
    theme: "lime",
    idea: {
      pitch: "An accessible educational management platform engineered specifically for students across visual, hearing, and cognitive disabilities.",
      whyItWasMade: "Most digital e-learning platforms are completely inaccessible to learners with auditory or visual impairments. Captioning and transcripts are rarely provided due to prohibitive manual transcription costs. EduAble won 1st Place at CODE AUTOMATA 2.0 for solving this challenge.",
      problemSolved: "Reduces video caption production time by 80% and removes digital learning barriers for specially-abled students."
    },
    implementation: {
      architecture: "Micro-automated event processing pipeline connecting Next.js frontend with an n8n automated webhook worker and FFmpeg audio extractor.",
      systemDesignHighlights: [
        "Event-driven n8n webhook workflow that ingests uploaded videos and extracts audio tracks via FFmpeg CLI",
        "Automated AI speech-to-text pipeline generating synchronized SRT and VTT subtitle files on the fly",
        "Secure signed streaming URLs with JWT access control for copyrighted coursework content",
        "Accessible, high-contrast, screen-reader optimized UI with accessible interactive media player"
      ],
      reliabilityScalability: "Asynchronous background video processing prevents server blocking, scalable event-based pipeline capable of processing concurrent multi-gigabyte media uploads."
    }
  },
  {
    section: "IDEA",
    category: "FINTECH & AI",
    title: "NiveshIQ",
    description: "AI-powered personal finance mentor for Indian retail investors — portfolio X-Ray with true XIRR, fund overlap heatmap, tax wizard, and Money Health Score.",
    technologies: ["React", "Tailwind CSS", "Chart.js", "Gemini AI", "ExcelJS"],
    year: "2026",
    image: "/projects/niveshiq.webp",
    previewVideo: "/projects/videos/niveshiq.mp4",
    archImage: "/projects/arch/niveshiq.gif",
    href: "https://niveshiq-tau.vercel.app/",
    liveUrl: "https://niveshiq-tau.vercel.app/",
    theme: "cyan",
    idea: {
      pitch: "A dedicated financial co-pilot tailored to Indian retail investors to demystify portfolio health, hidden stock overlaps, and tax implications.",
      whyItWasMade: "Most retail investors hold multiple mutual funds believing they are diversified, unaware that 40% to 60% of their holdings overlap in the exact same underlying companies, diluting returns and multiplying risk.",
      problemSolved: "Calculates true annualized returns (XIRR), exposes hidden mutual fund portfolio overlap, and generates structured tax harvesting guidance."
    },
    implementation: {
      architecture: "Client-side high-throughput analytical calculation engine integrated with Gemini AI for natural-language financial health diagnosis.",
      systemDesignHighlights: [
        "Mathematical Newton-Raphson approximation algorithms to compute true cash-flow XIRR in browser memory",
        "Matrix overlap calculation engine analyzing multi-fund portfolio holdings with Chart.js visualization",
        "Local CAS (Consolidated Account Statement) Excel parser using ExcelJS with zero server-side exposure for maximum privacy",
        "Structured prompt-engineering pipelines with Google Gemini for actionable financial health auditing"
      ],
      reliabilityScalability: "Zero backend storage footprint for complete user data privacy, rapid sub-100ms client-side recalculation of complex multi-year cash flows."
    }
  },
  { 
    section: "IDEA",
    category: "HEALTH & AI", 
    title: "NutriSnap", 
    description: "High-performance health and fitness ecosystem bridging members and pro coaches through real-time tracking, Groq-powered nutritional analysis, and secure Razorpay integration.", 
    technologies: ["Next.js", "Node.js", "MongoDB", "Gemini AI", "Razorpay", "Cloudinary"],
    year: "2026", 
    image: "/projects/nutrisnap.webp",
    previewVideo: "/projects/videos/nutrisnap.mp4",
    archImage: "/projects/arch/NutriSnap.gif",
    href: "https://nutrisnap-eight.vercel.app/",
    liveUrl: "https://nutrisnap-eight.vercel.app/",
    theme: "lime",
    idea: {
      pitch: "An interactive coaching and nutrition platform connecting fitness enthusiasts with coaches through rapid AI meal breakdowns and daily metric logging.",
      whyItWasMade: "Traditional calorie counting and diet tracking apps are manual, tedious, and disconnected from certified fitness coaches, leading to high abandonment rates.",
      problemSolved: "Automates meal logging via instantaneous AI computer vision and structured macronutrient breakdown while giving coaches live client progress dashboards."
    },
    implementation: {
      architecture: "Full-stack server-rendered Next.js architecture with high-speed inference pipeline via Groq LPU and Google Gemini multimodal APIs.",
      systemDesignHighlights: [
        "Sub-second multimodal image processing pipeline using Cloudinary and Groq AI inference",
        "Role-based access control (RBAC) separating athlete logging and coach administration portals",
        "MongoDB aggregate pipelines for tracking historic caloric and macronutrient trends",
        "Secure subscription billing workflows using Razorpay checkout and webhook verification"
      ],
      reliabilityScalability: "Ultra-low latency AI inference via high-throughput LPUs, optimized cloud media transformations, and scalable document-oriented data models."
    }
  },
  { 
    section: "IDEA",
    category: "AI & EDTECH", 
    title: "CareerPath-AI", 
    description: "Personalized AI profiling system mapping traits and skills to real-time industrial demand for demand-driven career paths.", 
    technologies: ["Next.js", "OpenAI", "PostgreSQL", "Prisma"],
    year: "2025", 
    image: "/projects/career-path.webp",
    previewVideo: "/projects/videos/careerpathai.mp4",
    archImage: "/projects/arch/careerpathai.gif",
    href: "https://career-path-ai-frontend.vercel.app/",
    liveUrl: "https://career-path-ai-frontend.vercel.app/",
    theme: "cyan",
    idea: {
      pitch: "An intelligent career navigation engine mapping individual student skills and cognitive strengths against real-time job market requirements.",
      whyItWasMade: "Students and career transitioners often pursue generic degrees without knowing the exact skills demanded by hiring managers today, leading to massive skill mismatches.",
      problemSolved: "Produces custom milestone-by-milestone learning roadmaps tailored to live industry hiring benchmarks."
    },
    implementation: {
      architecture: "Relational data modeling with Prisma ORM and PostgreSQL paired with structured LLM cognitive evaluation pipelines.",
      systemDesignHighlights: [
        "Structured psychometric and skill assessment evaluation engine",
        "Prisma schema with relational mapping between users, competencies, and recommended career trajectories",
        "Prompt chaining workflows generating sequenced quarterly milestone roadmaps",
        "Next.js App Router for server-rendered dashboards and cached skill graph visualizers"
      ],
      reliabilityScalability: "ACID-compliant relational integrity on PostgreSQL, indexed queries for rapid progression tracking, and deterministic structured JSON outputs from AI models."
    }
  },
  { 
    section: "IDEA",
    category: "AI & ECOMMERCE", 
    title: "LuxeVault", 
    description: "AI-enhanced E-commerce platform featuring a Zepto-sourced dummy product database with 8 Gemini-powered modules and secure Razorpay integration.", 
    technologies: ["MongoDB", "Express", "React", "Node.js", "Gemini AI", "Razorpay"],
    year: "2025", 
    image: "/projects/luxevault.webp",
    previewVideo: "/projects/videos/luxevault.mp4",
    archImage: "/projects/arch/luxevault.gif",
    href: "https://ai-enhanced-e-commerce-platform.vercel.app/",
    liveUrl: "https://ai-enhanced-e-commerce-platform.vercel.app/",
    theme: "lime",
    idea: {
      pitch: "A modern e-commerce storefront supercharged with 8 specialized AI micro-assistants for intelligent search, recommendation, and basket curation.",
      whyItWasMade: "Traditional e-commerce search engines rely on brittle keyword matching and generic product feeds, unable to answer contextual questions like 'What ingredients do I need for authentic Thai curry?'",
      problemSolved: "Enables contextual intent-based shopping, dynamic cart generation, and personalized smart product recommendations."
    },
    implementation: {
      architecture: "MERN stack architecture modularized with an AI intent dispatching layer routing user queries to targeted Gemini prompts.",
      systemDesignHighlights: [
        "8 specialized AI modules: semantic product discovery, recipe-to-cart generation, allergy filter, and comparison engine",
        "Express.js REST API with MongoDB indexing for sub-30ms product filtering across thousands of items",
        "Secure end-to-end checkout with Razorpay signature verification and order status state machine",
        "Redux Toolkit state management handling optimistic cart updates and real-time inventory checks"
      ],
      reliabilityScalability: "Modular AI intent dispatching minimizes token usage, MongoDB indexes handle concurrent search operations, and fault-tolerant payment states prevent duplicate charges."
    }
  },
  { 
    section: "IDEA",
    category: "AI & WEB3", 
    title: "OpenGuild", 
    description: "AI project-matching engine with a token-based incentive economy and real-time Socket.IO features for builder communities.", 
    technologies: ["React", "Socket.IO", "Ethereum", "Solidity", "Node.js"],
    year: "2025", 
    image: "/projects/openguild.webp",
    previewVideo: "/projects/videos/openguild.mp4",
    archImage: "/projects/arch/openguild.gif",
    href: "https://openguild.vercel.app/",
    liveUrl: "https://openguild.vercel.app/",
    theme: "cyan",
    idea: {
      pitch: "A decentralized collaboration engine matching developers and designers to open-source initiatives with cryptographic reputation incentives.",
      whyItWasMade: "Open-source contributors frequently struggle to find projects that match their exact skillset, while project maintainers lack transparent ways to reward verified contributions.",
      problemSolved: "Automates developer-to-project matchmaking and establishes verified proof-of-contribution via smart contracts."
    },
    implementation: {
      architecture: "Hybrid Web2 real-time messaging and Web3 smart contract architecture combining Node.js, Socket.IO, and Ethereum Solidity contracts.",
      systemDesignHighlights: [
        "Socket.IO bidirectional event rooms for real-time collaboration chats and sprint updates",
        "Solidity smart contracts managing tokenized milestone bounties and governance voting",
        "Ethers.js integration for non-custodial wallet authentication and transaction dispatch",
        "Vector-similarity ranking algorithm matching developer skill tags to repository issue requirements"
      ],
      reliabilityScalability: "Low-latency WebSocket connections for real-time guild chat, off-chain calculation of matching algorithms to avoid gas fees, and decentralized escrow verification."
    }
  },
  {
    section: "DESIGN",
    slug: "solene-cafe-bakery",
    category: "WEB DESIGN",
    title: "Solène Café & Bakery",
    description:
      "Warm editorial multi-page Next.js storefront and hospitality experience crafted for independent specialty coffee shops, artisan bakeries, and neighbourhood cafés.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod"],
    year: "2026",
    image: "/projects/solene.jpg",
    href: "https://solenecafe.vercel.app/",
    liveUrl: "https://solenecafe.vercel.app/",
    idea: {
      pitch:
        "An editorial specialty coffee & bakehouse storefront pairing generous whitespace, asymmetrical compositions, and a 13-route e-commerce, reservation, and hospitality flow.",
      whyItWasMade:
        "Most café templates look like generic dashboards or recycled landing pages. Solène was designed around a cohesive editorial system with Warm Cream (#F7F1E8), Espresso Brown (#3B2923), and Terracotta (#B87559) accents.",
      problemSolved:
        "Gives every hospitality experience—menu, reservations, e-commerce, and story—its own dedicated route with Playfair Display, DM Sans, and Cormorant Garamond typography."
    },
    implementation: {
      architecture:
        "13-route Next.js 15 App Router architecture with React 19, TypeScript, Tailwind CSS, Framer Motion (with prefers-reduced-motion), React Hook Form, and Zod validation.",
      systemDesignHighlights: [
        "Cohesive editorial palette: Warm Cream (#F7F1E8), Soft White (#FFFCF7), Espresso Brown (#3B2923), Terracotta (#B87559), Muted Sage (#87927A), Caramel (#C49A6C)",
        "Three-voice typography pairing Playfair Display, DM Sans, and Cormorant Garamond",
        "13 dedicated routes covering storefront, ordering, reservations, and editorial storytelling",
        "Type-safe forms and validation powered by React Hook Form and Zod"
      ],
      reliabilityScalability:
        "App Router route isolation, reduced-motion accessibility support, and schema-validated hospitality and e-commerce flows."
    }
  },
  {
    section: "DESIGN",
    category: "WEB DESIGN",
    title: "Solara",
    description:
      "Luxury coastal resort website built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and React Hook Form + Zod — translated faithfully from a 38-screen Google Stitch design system with 19 responsive routes and an interactive 4-step booking flow.",
    technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "React Hook Form", "Zod"],
    year: "2026",
    image: "/projects/solara.jpg",
    href: "https://github.com/ShvetGhareWork/Solara",
    liveUrl: "https://solararestro.vercel.app/",
    idea: {
      pitch:
        "A luxury coastal resort web experience translated from a 38-screen Google Stitch design system into 19 responsive routes and a 4-step booking flow.",
      whyItWasMade:
        "Hospitality and resort sites often lose visual fidelity when moving from design tools to production code. Solara bridges high-craft visual direction with full multi-route Next.js engineering.",
      problemSolved:
        "Delivers cohesive coastal editorial layouts, responsive navigation across 19 routes, and a validated 4-step reservation workflow."
    },
    implementation: {
      architecture:
        "Next.js 15 App Router multi-route architecture with TypeScript, Tailwind CSS design tokens, Framer Motion transitions, and React Hook Form + Zod validation.",
      systemDesignHighlights: [
        "Faithful translation of a 38-screen Google Stitch design system into reusable UI primitives",
        "19 responsive App Router routes covering suites, dining, wellness, experiences, and booking",
        "Interactive 4-step booking flow with React Hook Form state and Zod schema validation",
        "Smooth Framer Motion choreography tailored for desktop, tablet, and mobile viewports"
      ],
      reliabilityScalability:
        "Strict TypeScript types, schema-validated booking inputs, and route-level code splitting via Next.js 15 App Router."
    }
  },
];

export const experiences: Experience[] = [
  {
    dates: "FEB 2026 — PRESENT",
    role: "Full-Stack Developer & Project Lead",
    company: "EduAble  ·  Hackathon Project",
    bullets: [
      "Reduced caption setup time by ~80% by engineering an automated pipeline — n8n webhooks + FFmpeg — that extracts audio and generates SRT subtitle files on every upload, eliminating all manual captioning effort.",
      "Designed and deployed a full-stack LMS serving students across 3 disability categories (visual, hearing, cognitive), featuring accessible video streaming, AI-generated transcripts, and JWT-secured authentication — reducing content accessibility barriers for 100+ users.",
      "Awarded 1st Place at CODE AUTOMATA VER. 2.0 (CSMIT Panvel) among 40+ competing teams, recognized for technical innovation in AI-driven accessibility and real-world social impact."
    ]
  }
];

export const education: Education[] = [
  { 
    institution: "Universal College of Engineering, Mumbai", 
    degree: "B.E. in Computer Engineering", 
    years: "2023 — PRESENT", 
    award: "SGPA: 9.39 (Top of Batch)" 
  },
  { 
    institution: "Annasaheb Vartak College, Vasai", 
    degree: "Higher Secondary Education (HSC/12th)", 
    years: "2021 — 2023", 
    award: "82.83%" 
  },
];

export const skillCategories: SkillCategory[] = [
  {
    label: "LANGUAGES",
    skills: ["JavaScript", "Java", "Python", "C"]
  },
  {
    label: "FRAMEWORKS & LIBRARIES",
    skills: ["Node.js", "React.js", "Next.js", "Express.js", "Spring Boot"]
  },
  {
    label: "DATABASES & MESSAGING",
    skills: ["MongoDB", "PostgreSQL", "Redis", "Apache Kafka"]
  },
  {
    label: "CLOUD & DEVOPS",
    skills: ["AWS (EC2, S3, IAM, Route 53)", "Docker", "Google Cloud Storage", "GitHub Actions", "Prometheus", "Grafana", "Zipkin"]
  },
  {
    label: "APIS & AUTH",
    skills: ["RESTful API Design", "JWT", "Google OAuth (Passport.js)", "HMAC-SHA256", "Razorpay"]
  },
  {
    label: "TOOLS",
    skills: ["Git & GitHub", "Postman", "Maven", "Lua Scripting", "FFmpeg", "n8n"]
  },
  {
    label: "SPOKEN LANGUAGES",
    skills: ["English", "Marathi", "Hindi", "German (Learning)"]
  },
];

export const articles: Article[] = [
  {
    category: "CERTIFICATION",
    title: "AWS Certified Solutions Architect – Associate",
    excerpt: "Proficient in designing secure, resilient, and high-performing applications on AWS (EC2, S3, IAM, Route 53, EKS). Issued via Udemy.",
    readTime: "ISSUED 2025",
    href: ""
  },
  {
    category: "CERTIFICATION",
    title: "Backend Bootcamp + Ultimate React Course",
    excerpt: "Completed Advanced Backend Bootcamp and Ultimate React Course, covering exhaustive full-stack system architecture and modern React patterns.",
    readTime: "ISSUED 2025",
    href: "#"
  },
  {
    category: "CERTIFICATION",
    title: "Intro to Docker · MongoDB Basics · AWS Cloud Practitioner Essentials",
    excerpt: "Hands-on certifications covering containerisation with Docker, NoSQL with MongoDB, and foundational cloud services on AWS.",
    readTime: "ISSUED 2025",
    href: "#"
  },
  {
    category: "AWARDS & LEADERSHIP",
    title: "Hackathon Winner — CODE AUTOMATA VER. 2.0",
    excerpt: "Secured 1st Place at CSMIT Panvel among 50+ teams, recognised for technical innovation in AI-driven accessibility with EduAble LMS.",
    readTime: "2026",
    href: "#"
  },
  {
    category: "AWARDS & LEADERSHIP",
    title: "Cultural Secretary — College Student Council",
    excerpt: "Elected Cultural Secretary at Universal College of Engineering, managing large-scale cultural events and overseeing council operations.",
    readTime: "2024 — PRESENT",
    href: "#"
  },
  {
    category: "AWARDS & LEADERSHIP",
    title: "LeetCode — 360+ Problems Solved",
    excerpt: "Consistently solved 360+ problems across LinkedLists, Dynamic Programming, Graphs, Trees, and Arrays — sharpening algorithmic thinking and DSA fundamentals.",
    readTime: "ONGOING",
    href: "#leetcode"
  },
];

export const stats = [
  { num: "9.39", label: "SGPA · TOP 5–10%" },
  { num: "360+", label: "LEETCODE PROBLEMS" },
  { num: "08+", label: "PLATFORMS SHIPPED" },
  { num: "01", label: "HACKATHON WIN" },
];

export function getProjectSlug(project: Project): string {
  if (project.slug) return project.slug;
  return project.title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProjectDisplayTitle(project: Project): string {
  if (project.title === "Self-Healing Microservice Architecture") {
    return "Medicore";
  }
  return project.title;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => getProjectSlug(p) === slug);
}

export function getNextProject(currentSlug: string): Project {
  const idx = projects.findIndex((p) => getProjectSlug(p) === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}
