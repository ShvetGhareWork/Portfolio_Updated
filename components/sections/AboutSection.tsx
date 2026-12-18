export default function AboutSection() {
  return (
    <section id="about" className="px-12 py-24 border-b border-warm-border bg-warm-cream">
      <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-xs text-muted-taupe">00 / Profile</span>
          <h2 className="font-display text-[30px] sm:text-[44px] leading-[36px] sm:leading-[50px] tracking-[-0.6px] text-warm-charcoal font-normal">
            Calm software under <em className="italic text-terracotta">heavy load</em>
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-10">
          <p className="text-[18px] leading-[28px] text-warm-charcoal max-w-2xl">
            I focus on the parts of software engineers only notice when they fail: atomic seat locks, multi-broker event pipelines, and self-healing services. At Universal College of Engineering, I balance systems engineering with leading hackathon teams and serving as Cultural Secretary on the student council.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-warm-border">
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Degree</p>
              <p className="font-display text-2xl text-warm-charcoal">B.E. Computer Engineering</p>
              <p className="font-mono text-xs text-muted-taupe mt-1">Aug 2023 – Present</p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Standing</p>
              <p className="font-display text-3xl text-warm-charcoal tabular-nums">9.34 / 10</p>
              <p className="font-mono text-xs text-muted-taupe mt-1">Cumulative GPA</p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Hackathons</p>
              <p className="font-display text-2xl text-warm-charcoal">1st place · 5th place</p>
              <p className="font-mono text-xs text-muted-taupe mt-1">Code Automata · Nexthack</p>
            </div>
            <div>
              <p className="font-mono text-xs text-muted-taupe mb-2">Leadership</p>
              <p className="font-display text-2xl text-warm-charcoal">Cultural Secretary</p>
              <p className="font-mono text-xs text-muted-taupe mt-1">College Student Council</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
