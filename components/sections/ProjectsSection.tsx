"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

function SystemFlowDiagram({ nodes }: { nodes: string[] }) {
  return (
    <div className="rounded-[20px] bg-forest-ink/60 border border-forest-border px-4 py-3">
      <svg
        viewBox="0 0 420 42"
        className="w-full h-10"
        fill="none"
        aria-label={`Architecture flow: ${nodes.join(" to ")}`}
      >
        <line x1="56" y1="16" x2="148" y2="16" stroke="#C2562F" strokeWidth="1.25" />
        <line x1="172" y1="16" x2="262" y2="16" stroke="#C2562F" strokeWidth="1.25" />
        <line x1="286" y1="16" x2="366" y2="16" stroke="#C2562F" strokeWidth="1.25" />
        <circle cx="46" cy="16" r="4.5" fill="#C2562F" />
        <circle cx="160" cy="16" r="4.5" fill="#1F2A24" stroke="#C2562F" strokeWidth="1.5" />
        <circle cx="274" cy="16" r="4.5" fill="#1F2A24" stroke="#C2562F" strokeWidth="1.5" />
        <circle cx="374" cy="16" r="4.5" fill="#F3D98B" />
        {[46, 160, 274, 374].map((x, idx) => (
          <text
            key={x}
            x={x}
            y="35"
            textAnchor="middle"
            fill="#BDCAC1"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            {nodes[idx]}
          </text>
        ))}
      </svg>
    </div>
  );
}

export default function ProjectsSection() {
  const router = useRouter();

  const handleViewMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      e.preventDefault();
      doc.startViewTransition(() => {
        router.push("/projects");
      });
    }
  };

  return (
    <section id="projects" className="bg-forest-ink text-on-forest-ink px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 sm:gap-16 lg:gap-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-forest-border">
          <div>
            <span className="font-mono text-xs text-forest-muted">Selected works</span>
            <h2 className="font-display text-[36px] sm:text-[52px] lg:text-[64px] leading-[40px] sm:leading-[58px] lg:leading-[70px] tracking-[-1px] sm:tracking-[-1.2px] text-on-forest-ink mt-2 font-normal">
              Four <em className="italic text-butter-yellow">magazine spreads</em>
            </h2>
          </div>
          <p className="text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-forest-muted max-w-sm">
            Distributed backend systems, high-concurrency engines, and desktop tooling built for resilience and observability.
          </p>
        </div>

        {/* Spread 01: Medicore */}
        <article className="grid grid-cols-12 gap-6 lg:gap-8 items-center pb-12 sm:pb-16 border-b border-forest-border">
          <div className="col-span-12 lg:col-span-1 self-start">
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl italic text-butter-yellow">01</span>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <figure className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-forest-border bg-forest-surface">
              <img
                src="/projects/self-healing.png"
                alt="Medicore self-healing microservices platform"
                className="w-full aspect-video object-cover"
              />
              <figcaption className="px-4 sm:px-5 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs text-forest-muted border-t border-forest-border">
                Fig 01.1 — Prometheus metrics → Python ML anomaly detector → Kafka → Kubernetes remediation
              </figcaption>
            </figure>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-butter-yellow">
              <span>Aug 2026 – Present</span>
              <span>In development</span>
            </div>
            <h3 className="font-display text-[28px] sm:text-[32px] lg:text-[36px] leading-[34px] sm:leading-[38px] lg:leading-[42px] text-on-forest-ink font-normal">Medicore</h3>
            <p className="text-[16px] leading-[26px] text-forest-muted text-balance">
              Self-healing microservices architecture for a hospital system with Kubernetes orchestration, Kafka event streaming, Prometheus monitoring, and ML-driven anomaly detection.
            </p>
            <SystemFlowDiagram nodes={["Prometheus", "ML Detector", "Kafka Bus", "K8s Healer"]} />
            <div className="flex flex-wrap gap-2">
              {["Kubernetes", "Apache Kafka", "Prometheus", "Python"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-forest-border font-mono text-xs text-on-forest-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/ShvetGhareWork/Self-Healing-Microservice-Architecture"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-butter-yellow hover:text-on-forest-ink transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] w-fit pt-1"
            >
              <span>View repository on GitHub →</span>
            </a>
          </div>
        </article>

        {/* Spread 02: Ticketizer */}
        <article className="grid grid-cols-12 gap-6 lg:gap-8 items-center pb-12 sm:pb-16 border-b border-forest-border">
          <div className="col-span-12 lg:col-span-1 self-start">
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl italic text-butter-yellow">02</span>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-5 order-2 lg:order-1">
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-butter-yellow">
              <span>Jun 2026 – Oct 2026</span>
              <span>10,000+ reqs · 0 oversell</span>
            </div>
            <h3 className="font-display text-[28px] sm:text-[32px] lg:text-[36px] leading-[34px] sm:leading-[38px] lg:leading-[42px] text-on-forest-ink font-normal">Ticketizer</h3>
            <p className="text-[16px] leading-[26px] text-forest-muted">
              Distributed high-concurrency booking engine using Redis atomic Lua scripts for seat locking and HMAC-SHA256 validated payment webhooks. Achieved zero overselling across 10,000+ simultaneous requests.
            </p>
            <SystemFlowDiagram nodes={["Redis Lua", "HMAC Webhook", "Kafka 10k/s", "PostgreSQL"]} />
            <div className="flex flex-wrap gap-2">
              {["Java 21", "Spring Boot", "Next.js 15", "Redis Lua", "Apache Kafka", "PostgreSQL"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-forest-border font-mono text-xs text-on-forest-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/ShvetGhareWork/Ticketizer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-butter-yellow hover:text-on-forest-ink transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] w-fit pt-1"
            >
              <span>View repository on GitHub →</span>
            </a>
          </div>
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
            <figure className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-forest-border bg-forest-surface">
              <img
                src="/projects/ticketizer.png"
                alt="Ticketizer booking engine interface"
                className="w-full aspect-video object-cover"
              />
              <figcaption className="px-4 sm:px-5 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs text-forest-muted border-t border-forest-border">
                Fig 02.1 — Atomic Redis Lua seat lock → HMAC-SHA256 webhook → Kafka 10k/s → PostgreSQL
              </figcaption>
            </figure>
          </div>
        </article>

        {/* Spread 03: Atlas */}
        <article className="grid grid-cols-12 gap-6 lg:gap-8 items-center pb-12 sm:pb-16 border-b border-forest-border">
          <div className="col-span-12 lg:col-span-1 self-start">
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl italic text-butter-yellow">03</span>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <figure className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-forest-border bg-forest-surface">
              <img
                src="/projects/atlas.png"
                alt="Atlas microservices supply chain platform"
                className="w-full aspect-video object-cover"
              />
              <figcaption className="px-4 sm:px-5 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs text-forest-muted border-t border-forest-border">
                Fig 03.1 — 5 Microservices · SAGA Pattern · Zipkin Tracing · Prometheus &amp; Grafana
              </figcaption>
            </figure>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-butter-yellow">
              <span>Apr 2026 – May 2026</span>
              <span>5 microservices</span>
            </div>
            <h3 className="font-display text-[28px] sm:text-[32px] lg:text-[36px] leading-[34px] sm:leading-[38px] lg:leading-[42px] text-on-forest-ink font-normal">Atlas</h3>
            <p className="text-[16px] leading-[26px] text-forest-muted">
              Inventory and supply chain microservices platform spanning 5 services (API Gateway, Identity, Inventory, Order, AI Optimizer) with SAGA orchestration, Zipkin tracing, and GitHub Actions CI/CD.
            </p>
            <SystemFlowDiagram nodes={["API Gateway", "SAGA Order", "Kafka HA", "Zipkin + Prom"]} />
            <div className="flex flex-wrap gap-2">
              {["Spring Boot", "Apache Kafka", "PostgreSQL", "Zipkin", "Prometheus", "Docker"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-forest-border font-mono text-xs text-on-forest-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/ShvetGhareWork/Atlas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-butter-yellow hover:text-on-forest-ink transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] w-fit pt-1"
            >
              <span>View repository on GitHub →</span>
            </a>
          </div>
        </article>

        {/* Spread 04: Sonance */}
        <article className="grid grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="col-span-12 lg:col-span-1 self-start">
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl italic text-butter-yellow">04</span>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-5 order-2 lg:order-1">
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-butter-yellow">
              <span>Oct 2026 – Nov 2026</span>
              <span>Desktop application</span>
            </div>
            <h3 className="font-display text-[28px] sm:text-[32px] lg:text-[36px] leading-[34px] sm:leading-[38px] lg:leading-[42px] text-on-forest-ink font-normal">Sonance</h3>
            <p className="text-[16px] leading-[26px] text-forest-muted">
              Keyless cinematic Windows desktop music player powered by a Java 21 Spring Boot backend with HTTP Range proxy seeking, SSE playlist import, and SQLite state.
            </p>
            <SystemFlowDiagram nodes={["Electron", "Range Proxy", "SSE Import", "SQLite"]} />
            <div className="flex flex-wrap gap-2">
              {["Java 21", "Spring Boot", "React", "TypeScript", "Electron", "SQLite"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-forest-border font-mono text-xs text-on-forest-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/ShvetGhareWork"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-butter-yellow hover:text-on-forest-ink transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] w-fit pt-1"
            >
              <span>View repository on GitHub →</span>
            </a>
          </div>
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
            <figure className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-forest-border bg-forest-surface">
              <img
                src="/projects/sonance.jpg"
                alt="Sonance desktop music player"
                className="w-full aspect-video object-cover object-center"
              />
              <figcaption className="px-4 sm:px-5 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs text-forest-muted border-t border-forest-border">
                Fig 04.1 — Electron shell → HTTP Range proxy → SSE playlist import → SQLite
              </figcaption>
            </figure>
          </div>
        </article>

        {/* View More Projects CTA */}
        <div className="pt-10 border-t border-forest-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-forest-muted">Full archive</p>
            <p className="font-display text-2xl sm:text-3xl text-on-forest-ink mt-1">
              Explore all <em className="italic text-butter-yellow">implementation </em> &amp; idea-based projects
            </p>
          </div>
          <Link
            href="/projects"
            onClick={handleViewMore}
            className="px-7 py-3.5 rounded-full bg-terracotta text-on-terracotta font-medium text-[15px] hover:bg-terracotta-hover transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] inline-flex items-center gap-2 w-fit shrink-0"
          >
            <span>View more projects →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
