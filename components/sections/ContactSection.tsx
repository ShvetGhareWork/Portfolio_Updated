"use client";

import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { AmphoraLine, DelphicSun } from "@/components/ui/GreekArtifacts";

const SERVICE_OPTIONS = [
  "Backend & Systems",
  "Full-Stack Web App",
  "Website Design",
  "AI / ML Integration",
  "Still open",
] as const;

const SCOPE_OPTIONS = [
  "Internship / Role",
  "Freelance Project",
  "MVP Build",
  "System Architecture",
  "Let's discuss",
] as const;

const TOTAL_STEPS = 5;

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const inquiryRef = useRef<HTMLDivElement>(null);
  const notebookRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(2);
  const rawRotateY = useMotionValue(-5);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const handleNotebookMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !notebookRef.current) return;
    const rect = notebookRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 14 - 3);
    rawRotateX.set(-py * 10 + 1);
  };

  const handleNotebookMouseLeave = () => {
    rawRotateX.set(2);
    rawRotateY.set(-5);
  };

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [scope, setScope] = useState("");
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);

  const todayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date());
    } catch {
      return "2026";
    }
  }, []);

  const toggleNeed = (item: string) => {
    setNeeds((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const scrollToInquiry = () => {
    if (window.__lenis && inquiryRef.current) {
      window.__lenis.scrollTo(inquiryRef.current, { offset: -64 });
    } else {
      inquiryRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const canAdvanceStep = () => {
    if (step === 1) return name.trim().length > 0;
    if (step === 2) return needs.length > 0;
    if (step === 3) return scope.trim().length > 0;
    if (step === 4) return true;
    return false;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS && canAdvanceStep()) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setEmailError("");
      setStep((s) => s - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!validEmail) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");
    setIsSubmitting(true);
    setSendError(false);

    const compiledMessage = [
      `Needs: ${needs.join(", ") || "Not specified"}`,
      `Engagement / Scope: ${scope || "Not specified"}`,
      `Note: ${note.trim() || "—"}`,
    ].join("\n");

    try {
      const formData = new FormData();
      formData.append("access_key", "ab7eba12-b1e6-4cd9-afc9-23141d1acde8");
      formData.append("name", name.trim());
      formData.append("email", trimmedEmail);
      formData.append("message", compiledMessage);
      formData.append("subject", `New Portfolio Inquiry: ${name.trim()}`);
      formData.append("from_name", "Portfolio Inquiry Notebook");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setSendError(true);
      }
    } catch {
      setSendError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetInquiry = () => {
    setStep(1);
    setName("");
    setNeeds([]);
    setScope("");
    setNote("");
    setEmail("");
    setEmailError("");
    setSubmitted(false);
    setSendError(false);
  };

  const progressPct = (step / TOTAL_STEPS) * 100;

  return (
    <>
      {/* 1. Split Architectural "TAKE A SEAT." Band */}
      <section
        id="contact"
        className="relative min-h-screen border-t border-warm-border bg-forest-ink overflow-hidden flex items-center"
      >
        <img
          src="/contact-seat-greek.jpg"
          alt="Classical Greek architectural interior with klismos chair and terracotta amphora"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        {/* Subtle legibility gradient on mobile where text stacks */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-b from-forest-ink/75 via-forest-ink/40 to-forest-ink/70 pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left Dark Wall Overlay */}
          <div className="lg:col-span-5 lg:pl-14 xl:pl-20 flex flex-col gap-3.5 text-on-forest-ink">
            <h2 className="font-condensed text-[68px] sm:text-[84px] lg:text-[96px] leading-[0.88] tracking-[0.01em] uppercase font-normal">
              Take
              <br />
              a <span className="text-butter-yellow">seat.</span>
            </h2>
            <p className="font-handwriting text-[22px] sm:text-[25px] leading-[1.3] text-on-forest-ink/90 max-w-sm">
              Tell me about your project or role. I&apos;ll reply personally.
            </p>
          </div>

          {/* Right Sunlit Travertine Wall Overlay (beside the klismos chair) */}
          <div className="lg:col-span-4 lg:col-start-8 lg:pt-36 flex flex-col items-start gap-3">
            <motion.button
              type="button"
              onClick={scrollToInquiry}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-3.5 pl-2 pr-6 py-2 rounded-full border border-warm-charcoal/15 bg-soft-card/85 backdrop-blur-md text-warm-charcoal shadow-[0_14px_34px_-12px_rgba(28,27,46,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-terracotta/50 hover:bg-soft-card transition-all duration-300 cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-forest-ink text-butter-yellow group-hover:bg-terracotta group-hover:text-on-terracotta flex items-center justify-center transition-colors duration-300">
                <ArrowDown
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase font-medium">
                Take a seat
              </span>
            </motion.button>

            <div className="flex flex-col gap-1 font-mono text-xs text-on-forest-ink lg:text-warm-charcoal/90 pt-0.5">
              <a
                href="mailto:ghareshvet2006@gmail.com"
                className="hover:text-terracotta transition-colors"
              >
                ghareshvet2006@gmail.com
              </a>
              <a
                href="tel:+917249832504"
                className="hover:text-terracotta transition-colors"
              >
                +91 7249832504
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 5-Step Inquiry + Live Ring-Bound Notebook */}
      <section
        ref={inquiryRef}
        className="bg-warm-cream text-warm-charcoal px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-warm-border"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: 5-Step Conversational Form */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Progress Header */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-taupe">
                {submitted ? "5 OF 5 · SENT" : `${step} OF ${TOTAL_STEPS}`}
              </span>
              <div className="w-full h-[2px] bg-warm-border overflow-hidden rounded-full">
                <motion.div
                  initial={false}
                  animate={{ width: `${submitted ? 100 : progressPct}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-warm-charcoal"
                />
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-5 py-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-tint text-on-terracotta-tint font-mono text-[11px] uppercase tracking-[0.12em] w-fit">
                  <Check size={13} />
                  <span>Note received</span>
                </div>
                <h3 className="font-display text-[40px] sm:text-[52px] leading-[1.02] tracking-[-0.02em] text-warm-charcoal">
                  Thanks, <em className="italic text-terracotta">{name.trim() || "friend"}</em>.
                </h3>
                <p className="text-[16px] leading-[26px] text-muted-taupe max-w-md">
                  Your inquiry has been logged and sent directly to{" "}
                  <span className="text-warm-charcoal font-medium">ghareshvet2006@gmail.com</span>.
                  I&apos;ll reply personally soon.
                </p>
                <button
                  type="button"
                  onClick={resetInquiry}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-warm-border bg-soft-card text-warm-charcoal font-mono text-xs uppercase tracking-[0.1em] hover:border-terracotta hover:text-terracotta transition-colors w-fit cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Write another note</span>
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <h3 className="font-condensed text-[44px] sm:text-[54px] leading-[0.95] tracking-[0.01em] uppercase text-warm-charcoal font-normal">
                      What&apos;s your name?
                    </h3>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleNext();
                        }
                      }}
                      placeholder="First name"
                      aria-label="Your name"
                      className="w-full bg-transparent border-b-[1.5px] border-warm-charcoal/80 py-3 text-[18px] text-warm-charcoal placeholder:text-muted-taupe/65 focus:border-terracotta focus:outline-none transition-colors"
                    />

                    <div className="flex items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!canAdvanceStep()}
                        className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs tracking-[0.08em] transition-all cursor-pointer ${
                          canAdvanceStep()
                            ? "bg-forest-ink text-on-forest-ink hover:bg-terracotta"
                            : "bg-warm-charcoal/25 text-warm-charcoal/60 cursor-not-allowed"
                        }`}
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        <span>Next</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <h3 className="font-condensed text-[44px] sm:text-[54px] leading-[0.95] tracking-[0.01em] uppercase text-warm-charcoal font-normal">
                        What do you need?
                      </h3>
                      <p className="text-[14px] text-muted-taupe mt-2">
                        Several are possible.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {SERVICE_OPTIONS.map((item) => {
                        const selected = needs.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleNeed(item)}
                            className={`px-4 py-2 rounded-full border text-[13px] transition-all cursor-pointer ${
                              selected
                                ? "border-terracotta bg-terracotta-tint text-on-terracotta-tint font-medium"
                                : "border-warm-charcoal/20 bg-soft-card/70 text-warm-charcoal hover:border-terracotta/60"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-5 pt-1">
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!canAdvanceStep()}
                        className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs tracking-[0.08em] transition-all cursor-pointer ${
                          canAdvanceStep()
                            ? "bg-forest-ink text-on-forest-ink hover:bg-terracotta"
                            : "bg-warm-charcoal/25 text-warm-charcoal/60 cursor-not-allowed"
                        }`}
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        <span>Next</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="text-[13px] underline underline-offset-4 text-muted-taupe hover:text-warm-charcoal transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <h3 className="font-condensed text-[44px] sm:text-[54px] leading-[0.95] tracking-[0.01em] uppercase text-warm-charcoal font-normal">
                      Engagement or scope?
                    </h3>

                    <div className="flex flex-wrap gap-2.5">
                      {SCOPE_OPTIONS.map((item) => {
                        const selected = scope === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScope(item)}
                            className={`px-4 py-2 rounded-full border text-[13px] transition-all cursor-pointer ${
                              selected
                                ? "border-terracotta bg-terracotta-tint text-on-terracotta-tint font-medium"
                                : "border-warm-charcoal/20 bg-soft-card/70 text-warm-charcoal hover:border-terracotta/60"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-5 pt-1">
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!canAdvanceStep()}
                        className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs tracking-[0.08em] transition-all cursor-pointer ${
                          canAdvanceStep()
                            ? "bg-forest-ink text-on-forest-ink hover:bg-terracotta"
                            : "bg-warm-charcoal/25 text-warm-charcoal/60 cursor-not-allowed"
                        }`}
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        <span>Next</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="text-[13px] underline underline-offset-4 text-muted-taupe hover:text-warm-charcoal transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <h3 className="font-condensed text-[44px] sm:text-[54px] leading-[0.95] tracking-[0.01em] uppercase text-warm-charcoal font-normal">
                        Anything else?
                      </h3>
                      <p className="text-[14px] text-muted-taupe mt-2">
                        Optional. Idea, link, deadline, anything that helps.
                      </p>
                    </div>

                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write a quick note..."
                      aria-label="Additional notes"
                      className="w-full bg-transparent border-b-[1.5px] border-warm-charcoal/80 py-3 text-[16px] text-warm-charcoal placeholder:text-muted-taupe/65 focus:border-terracotta focus:outline-none transition-colors resize-none"
                    />

                    <div className="flex items-center gap-5 pt-1">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-ink text-on-forest-ink hover:bg-terracotta font-mono text-xs tracking-[0.08em] transition-colors cursor-pointer"
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        <span>Next</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="text-[13px] underline underline-offset-4 text-muted-taupe hover:text-warm-charcoal transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.form
                    key="step-5"
                    onSubmit={handleSubmit}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <h3 className="font-condensed text-[44px] sm:text-[54px] leading-[0.95] tracking-[0.01em] uppercase text-warm-charcoal font-normal">
                        Where may I reply?
                      </h3>
                      <p className="text-[14px] text-muted-taupe mt-2">
                        The answer comes personally from me.
                      </p>
                    </div>

                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError("");
                        }}
                        placeholder="e-mail"
                        aria-label="Your email address"
                        className="w-full bg-transparent border-b-[1.5px] border-warm-charcoal/80 py-3 text-[18px] text-warm-charcoal placeholder:text-muted-taupe/65 focus:border-terracotta focus:outline-none transition-colors"
                      />
                      {emailError && (
                        <p className="font-mono text-[11px] text-terracotta mt-2">
                          • {emailError}
                        </p>
                      )}
                      {sendError && (
                        <p className="font-mono text-[11px] text-terracotta mt-2">
                          • Could not send automatically. Please email ghareshvet2006@gmail.com directly.
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-5 pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-ink text-on-forest-ink hover:bg-terracotta font-mono text-xs tracking-[0.08em] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        <span>{isSubmitting ? "Sending..." : "Send inquiry"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="text-[13px] underline underline-offset-4 text-muted-taupe hover:text-warm-charcoal transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            )}
          </div>

          {/* Right Column: 3D Live Ring-Bound Spiral Notebook (fades in from left) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.div
              ref={notebookRef}
              onMouseMove={handleNotebookMouseMove}
              onMouseLeave={handleNotebookMouseLeave}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1400 }}
              className="relative select-none"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                      }
                }
                className="relative flex rounded-[14px] shadow-[0_32px_68px_-20px_rgba(28,27,46,0.32),0_12px_24px_-12px_rgba(28,27,46,0.18)]"
              >
                {/* 3D Stacked Paper Back Layers */}
                <div
                  aria-hidden="true"
                  style={{ transform: "translateZ(-14px) translate(10px, 10px)" }}
                  className="pointer-events-none hidden sm:block absolute inset-0 left-[86px] rounded-r-[14px] border border-warm-charcoal/15 bg-[#EFECE5]"
                />
                <div
                  aria-hidden="true"
                  style={{ transform: "translateZ(-7px) translate(5px, 5px)" }}
                  className="pointer-events-none hidden sm:block absolute inset-0 left-[86px] rounded-r-[14px] border border-warm-charcoal/15 bg-[#F5F2EB]"
                />

                {/* Left Cover Edge (3D Translucent Frosted Spine fading in from left) */}
                <div
                  style={{
                    transform: "translateZ(4px)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 28%, black 65%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 28%, black 65%)",
                  }}
                  className="hidden sm:flex w-[96px] shrink-0 rounded-l-[14px] border border-r-0 border-warm-charcoal/15 bg-gradient-to-r from-[#EAE8E3]/80 via-[#F4F2EE]/95 to-[#E5E3DD] items-center justify-center overflow-hidden relative"
                >
                  <span className="font-condensed text-[56px] tracking-[0.06em] text-warm-charcoal/20 [writing-mode:vertical-rl] rotate-180 uppercase select-none">
                    {name.trim() ? name.trim().toUpperCase() : "SHVET"}
                  </span>
                </div>

                {/* 6 Elevated 3D Metallic Binder Rings + Punched Holes */}
                <div
                  aria-hidden="true"
                  style={{ transform: "translateZ(18px)" }}
                  className="hidden sm:flex flex-col justify-between py-8 -mx-3.5 z-30 pointer-events-none"
                >
                  {[0, 1, 2, 3, 4, 5].map((ring) => (
                    <div
                      key={ring}
                      className={`relative flex items-center ${ring === 2 ? "mb-6" : ""}`}
                    >
                      <span className="w-2 h-2 rounded-full bg-warm-charcoal/25 shadow-inner -mr-1" />
                      <div className="w-7 h-2.5 rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#C5C3D0] to-[#656375] border border-warm-charcoal/30 shadow-[0_4px_8px_rgba(28,27,46,0.35)]" />
                      <span className="w-2 h-2 rounded-full bg-warm-charcoal/25 shadow-inner -ml-1" />
                    </div>
                  ))}
                </div>

                {/* Right 3D Ruled Paper Page */}
                <div
                  className="relative flex-1 rounded-[14px] sm:rounded-l-none sm:rounded-r-[14px] border border-warm-charcoal/18 bg-[#FAF8F3] px-6 sm:px-10 py-7 min-h-[390px] overflow-hidden"
                  style={{
                    transform: "translateZ(2px)",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(28, 27, 46, 0.08) 31px, rgba(28, 27, 46, 0.08) 32px)",
                    backgroundPosition: "0 26px",
                  }}
                >
                  {/* Spine crease shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-warm-charcoal/[0.07] to-transparent"
                  />

                  {/* Vertical margin rule */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-12 sm:left-24 w-px bg-terracotta/18"
                  />

                  {/* Notebook Top Header */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-muted-taupe pb-6">
                    <span>Note for Shvet</span>
                    <span>{todayLabel}</span>
                  </div>

                  {/* Live Inquiry Title */}
                  <div className="relative z-10 pb-4">
                    <p className="text-[10px] font-mono text-muted-taupe">
                      New Inquiry of
                    </p>
                    <h4 className="font-condensed text-[42px] sm:text-[48px] leading-[0.96] tracking-[0.01em] uppercase text-warm-charcoal mt-1 break-words">
                      {name.trim() ? (
                        name.trim().toUpperCase()
                      ) : (
                        <span className="text-warm-charcoal/25">YOU</span>
                      )}
                    </h4>
                  </div>

                  {/* Live Lined Rows */}
                  <div className="relative z-10 flex flex-col gap-3 pt-2">
                    <div className="grid grid-cols-12 items-baseline gap-2">
                      <span className="col-span-3 font-mono text-[10px] text-muted-taupe">
                        project
                      </span>
                      <span className="col-span-9 font-handwriting text-[20px] leading-tight text-warm-charcoal truncate">
                        {needs.length > 0 ? needs.join(", ") : ""}
                      </span>
                    </div>

                    <div className="grid grid-cols-12 items-baseline gap-2">
                      <span className="col-span-3 font-mono text-[10px] text-muted-taupe">
                        scope
                      </span>
                      <span className="col-span-9 font-handwriting text-[20px] leading-tight text-warm-charcoal truncate">
                        {scope}
                      </span>
                    </div>

                    <div className="grid grid-cols-12 items-baseline gap-2">
                      <span className="col-span-3 font-mono text-[10px] text-muted-taupe">
                        note
                      </span>
                      <span className="col-span-9 font-handwriting text-[20px] leading-tight text-warm-charcoal/90 line-clamp-2">
                        {note}
                      </span>
                    </div>

                    <div className="grid grid-cols-12 items-baseline gap-2 pt-1">
                      <span className="col-span-3 font-mono text-[10px] text-muted-taupe">
                        Reply to
                      </span>
                      <span className="col-span-9 font-handwriting text-[20px] leading-tight text-terracotta truncate">
                        {email}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Direct Contact Strip Underneath Notebook */}
            <div className="pt-4 border-t border-warm-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-warm-charcoal">
              <div className="flex flex-col gap-0.5">
                <a
                  href="mailto:ghareshvet2006@gmail.com"
                  className="hover:text-terracotta transition-colors font-medium"
                >
                  ghareshvet2006@gmail.com
                </a>
                <a
                  href="tel:+917249832504"
                  className="text-muted-taupe hover:text-terracotta transition-colors font-mono text-xs"
                >
                  +91 7249832504
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <AmphoraLine className="w-5 h-6 text-terracotta/55" />
                <p className="font-mono text-[11px] text-muted-taupe">
                  Mumbai · India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-forest-ink text-on-forest-ink px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 pb-8 border-t border-forest-border">
        <div className="max-w-[1380px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 border-t border-l border-forest-border">
            {/* Signature & Back to Top */}
            <div className="md:col-span-6 p-6 sm:p-8 border-r border-b border-forest-border flex flex-col justify-between gap-8">
              <div>
                <p className="font-display text-[44px] sm:text-[56px] leading-[0.95] tracking-[-0.02em] text-on-forest-ink font-normal">
                  Shvet <em className="font-editorial italic text-butter-yellow font-normal">Ghare</em>
                </p>
                <p className="font-mono text-xs text-forest-muted mt-3">
                  Backend &amp; distributed systems engineer · Mumbai, India
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (window.__lenis) {
                    window.__lenis.scrollTo(0);
                  } else {
                    window.scrollTo({
                      top: 0,
                      behavior: prefersReducedMotion ? "auto" : "smooth",
                    });
                  }
                }}
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-[9px] border border-forest-border bg-forest-surface/70 text-on-forest-ink hover:border-butter-yellow hover:text-butter-yellow font-mono text-[11px] tracking-[0.12em] uppercase transition-colors w-fit cursor-pointer"
              >
                <ArrowUp
                  size={13}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Back to top</span>
              </button>
            </div>

            {/* Index Links */}
            <div className="md:col-span-3 p-6 sm:p-8 border-r border-b border-forest-border flex flex-col gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-forest-muted">
                Navigation
              </span>
              <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 text-[14px]">
                {[
                  { label: "Profile", href: "#about" },
                  { label: "Spreads", href: "#projects" },
                  { label: "Experience", href: "#experience" },
                  { label: "Tools & Craft", href: "#skills" },
                  { label: "Contact", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-on-forest-ink/85 hover:text-butter-yellow transition-colors w-fit"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* External Profiles */}
            <div className="md:col-span-3 p-6 sm:p-8 border-r border-b border-forest-border flex flex-col gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-forest-muted">
                Elsewhere
              </span>
              <div className="flex flex-col gap-2.5 text-[14px]">
                {[
                  { label: "GitHub", href: "https://github.com/ShvetGhareWork" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/shvetghare1234" },
                  { label: "LeetCode", href: "https://leetcode.com/u/notshvet-exe" },
                  { label: "Codeforces", href: "https://codeforces.com/profile/notshvet.exe" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-on-forest-ink/85 hover:text-butter-yellow transition-colors w-fit"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="text-forest-muted group-hover:text-butter-yellow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-forest-muted">
            <span className="inline-flex items-center gap-2">
              <DelphicSun className="w-4 h-4 text-butter-yellow/75" />
              <span>© {new Date().getFullYear()} Shvet Ghare</span>
            </span>
            <span>Java 21 · Spring Boot · Kafka · Kubernetes</span>
          </div>
        </div>
      </footer>
    </>
  );
}
