import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AboutPageView from "@/components/sections/AboutPageView";

export const metadata = {
  title: "About — Shvet Ghare",
  description:
    "Backend & distributed systems engineer from Mumbai. B.E. Computer Engineering, hackathon winner, and Cultural Secretary.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-warm-cream text-warm-charcoal">
      <header className="sticky top-0 z-30 px-5 sm:px-8 lg:px-12 py-3.5 border-b border-warm-border bg-soft-card">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-warm-charcoal hover:text-terracotta transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-taupe">
            00 / Profile
          </span>
        </div>
      </header>

      <main>
        <AboutPageView />
      </main>
    </div>
  );
}
