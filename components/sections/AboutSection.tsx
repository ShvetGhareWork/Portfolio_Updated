function FlutedColumnDivider() {
  return (
    <svg
      viewBox="0 0 10 80"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="hidden md:block absolute left-0 top-1 bottom-1 w-[10px] h-[calc(100%-8px)] text-butter-yellow/55 pointer-events-none"
    >
      {/* Top & bottom abacus ticks */}
      <line x1="1" y1="1.5" x2="9" y2="1.5" stroke="currentColor" strokeWidth="1" />
      <line x1="1" y1="78.5" x2="9" y2="78.5" stroke="currentColor" strokeWidth="1" />
      {/* Three vertical flutes */}
      <line x1="2.5" y1="3" x2="2.5" y2="77" stroke="currentColor" strokeWidth="0.8" />
      <line x1="5" y1="3" x2="5" y2="77" stroke="currentColor" strokeWidth="0.8" />
      <line x1="7.5" y1="3" x2="7.5" y2="77" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

const ABOUT_STATS = [
  {
    label: "Degree",
    value: "B.E. Computer Engineering",
    sub: "Aug 2023 – Present",
    valueClass: "text-xl sm:text-2xl",
  },
  {
    label: "Standing",
    value: "9.34 / 10",
    sub: "Cumulative GPA",
    valueClass: "text-2xl sm:text-3xl tabular-nums",
  },
  {
    label: "Hackathons",
    value: (
      <>
        <span className="block">1st place</span>
        <span className="block">5th place</span>
      </>
    ),
    sub: "Code Automata · Nexthack 2.0",
    valueClass: "text-xl sm:text-2xl",
  },
  {
    label: "Leadership",
    value: "Cultural Secretary",
    sub: "College Student Council",
    valueClass: "text-xl sm:text-2xl",
  },
] as const;

export default function AboutSection() {
  return (
    <section id="about" className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24 border-b border-warm-border bg-warm-cream">
      <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[44px] leading-[38px] sm:leading-[46px] lg:leading-[50px] tracking-[-0.6px] text-warm-charcoal font-normal">
            Calm software under <em className="italic text-terracotta">heavy load</em>
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8 sm:gap-10">
          <p className="text-[16px] leading-[26px] sm:text-[18px] sm:leading-[28px] text-warm-charcoal max-w-2xl">
            I focus on the parts of software engineers only notice when they fail: atomic seat locks, multi-broker event pipelines, and self-healing services. At Universal College of Engineering, I balance systems engineering with leading hackathon teams and serving as Cultural Secretary on the student council.
          </p>

          <div className="bg-[#FAF7F0] border border-butter-yellow/35 p-5 sm:p-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 md:gap-0">
              {ABOUT_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`relative ${
                    idx > 0 ? "md:pl-6" : ""
                  } ${idx < ABOUT_STATS.length - 1 ? "md:pr-5" : ""}`}
                >
                  {idx > 0 && <FlutedColumnDivider />}
                  <p
                    style={{ fontFamily: "var(--font-cinzel)" }}
                    className="text-xs tracking-[0.12em] uppercase text-warm-charcoal mb-2 font-medium"
                  >
                    {stat.label}
                  </p>
                  <p className={`font-display ${stat.valueClass} text-warm-charcoal leading-snug`}>
                    {stat.value}
                  </p>
                  <p className="font-mono text-xs text-warm-charcoal/70 mt-1.5">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
