import { Trophy } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-12 py-24 border-b border-warm-border bg-warm-cream">
      <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-4">
          <span className="font-mono text-xs text-muted-taupe">04 / Experience &amp; awards</span>
          <h2 className="font-display text-[30px] sm:text-[44px] leading-[36px] sm:leading-[50px] tracking-[-0.6px] text-warm-charcoal mt-2 font-normal">
            Leadership in <em className="italic text-terracotta">delivery</em>
          </h2>
          <p className="text-[14px] leading-[21px] text-muted-taupe mt-4">
            From leading hackathon-winning teams to organizing campus-wide cultural festivals as Cultural Secretary on the College Student Council.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <article className="bg-soft-card border border-warm-border rounded-[24px] p-8 flex flex-col gap-5 shadow-[0_12px_32px_-12px_rgba(43,38,34,0.08)]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-[32px] leading-[38px] tracking-[-0.3px] text-warm-charcoal font-normal">
                  Project lead &amp; full-stack developer — EduAble
                </h3>
                <p className="font-mono text-xs text-muted-taupe mt-1">
                  Feb 2026 · Accessibility-first LMS · Next.js, Node.js, MongoDB, FFmpeg, n8n, Google Cloud Storage
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-butter-yellow text-on-butter-yellow font-mono text-xs font-medium">
                <Trophy size={14} className="text-terracotta" aria-hidden="true" />
                <span>1st place · Code Automata ver. 2.0</span>
              </span>
            </div>
            <ul className="flex flex-col gap-3 text-[16px] leading-[26px] text-warm-charcoal list-disc pl-5">
              <li>
                Reduced caption setup time by ~80% by engineering an automated n8n webhook and FFmpeg pipeline that extracts audio and generates SRT subtitle files on every upload.
              </li>
              <li>
                Designed and deployed a full-stack LMS across 3 disability categories (visual, hearing, cognitive) with accessible video streaming, AI transcripts, and JWT authentication, serving 100+ users.
              </li>
              <li>
                Led the team and owned delivery of EduAble, winning 1st place at Code Automata ver. 2.0 (CSMIT Panvel) among 20+ teams.
              </li>
            </ul>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-soft-card border border-warm-border rounded-[20px] p-6 flex flex-col gap-3 shadow-[0_12px_32px_-12px_rgba(43,38,34,0.08)]">
              <span className="font-mono text-xs text-muted-taupe">Achievements &amp; assessments</span>
              <ul className="flex flex-col gap-2.5 text-[14px] leading-[21px] text-warm-charcoal">
                <li>
                  <strong className="font-semibold">Nexthack 2.0, IITM Janakpuri, Delhi</strong> — 5th place among 500+ teams.
                </li>
                <li>
                  <strong className="font-semibold">TCS iON NQT – IT (Aug 2026)</strong> — 72.95% cognitive, 71.12% advanced aptitude.
                </li>
                <li>
                  <strong className="font-semibold">Cultural Secretary</strong> — College Student Council leadership.
                </li>
              </ul>
            </div>
            <div className="bg-soft-card border border-warm-border rounded-[20px] p-6 flex flex-col gap-3 shadow-[0_12px_32px_-12px_rgba(43,38,34,0.08)]">
              <span className="font-mono text-xs text-muted-taupe">Certifications &amp; coursework</span>
              <ul className="flex flex-col gap-2.5 text-[14px] leading-[21px] text-warm-charcoal">
                <li>
                  <strong className="font-semibold">AWS Cloud Practitioner Essentials</strong> (AWS, 2024)
                </li>
                <li>
                  <strong className="font-semibold">MongoDB Basics</strong> (MongoDB University, 2024)
                </li>
                <li>
                  <strong className="font-semibold">Coursework:</strong> AWS Solutions Architect, Node.js, React, Docker.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
