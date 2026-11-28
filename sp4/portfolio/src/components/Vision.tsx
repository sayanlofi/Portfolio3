"use client";

import { motion } from "framer-motion";
import { Container, Reveal, EASE } from "./ui";

const TERMINAL_LINES = [
  { p: "sayan@dev:~$ ", c: "init mindset --precision" },
  { p: "", c: "→ loading design tokens ......... ok" },
  { p: "", c: "→ compiling personality ......... ok" },
  { p: "", c: "→ enforcing clean architecture .. ok" },
  { p: "sayan@dev:~$ ", c: "ship --vibe", cursor: true },
];

export default function Vision() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: EASE }}
            className="relative overflow-hidden rounded-[28px] border border-white/10 sm:rounded-[36px]"
            style={{
              background:
                "linear-gradient(135deg, #3B0764 0%, #4C1D95 35%, #1E3A8A 75%, #172554 100%)",
            }}
          >
            {/* Grid + glow overlays */}
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(139,92,246,0.5), transparent 70%)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(59,130,246,0.45), transparent 70%)" }}
            />

            <div className="relative grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
              {/* Left — holographic terminal */}
              <Reveal delay={0.1}>
                <div className="relative" style={{ perspective: "1200px" }}>
                  {/* Floating wireframe geometry */}
                  <motion.svg
                    aria-hidden
                    viewBox="0 0 120 120"
                    className="absolute -right-2 -top-8 h-24 w-24 text-cyan-300/70 sm:-right-6 sm:h-32 sm:w-32"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                  >
                    <g fill="none" stroke="currentColor" strokeWidth="1.2">
                      <polygon points="60,8 108,36 108,84 60,112 12,84 12,36" />
                      <polygon points="60,8 60,112 12,36 108,36 12,84 108,84" opacity="0.5" />
                      <circle cx="60" cy="60" r="14" opacity="0.8" />
                    </g>
                  </motion.svg>

                  <motion.div
                    initial={{ rotateX: 10, rotateY: -12 }}
                    whileInView={{ rotateX: 4, rotateY: -6 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE }}
                    className="rounded-xl border border-white/20 bg-black/55 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Title bar */}
                    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      <span className="ml-2 font-mono text-[11px] text-white/40">
                        mindset.sh — zsh
                      </span>
                    </div>
                    {/* Body */}
                    <div className="space-y-2 p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
                      {TERMINAL_LINES.map((line, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.35 + i * 0.18, duration: 0.4, ease: EASE }}
                        >
                          {line.p && <span className="text-cyan-300">{line.p}</span>}
                          <span className={line.p ? "text-white/90" : "text-emerald-300/90"}>
                            {line.c}
                          </span>
                          {line.cursor && (
                            <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-cyan-300 animate-blink" />
                          )}
                        </motion.p>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </Reveal>

              {/* Right — copy */}
              <div>
                <Reveal delay={0.15}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                    Vision
                  </span>
                  <p className="mt-7 font-mono text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                    Mindset
                  </p>
                  <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-white">
                    Code with Precision
                    <br />
                    and{" "}
                    <span
                      className="bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, #FF5C00, #FF9A5C 55%, #93C5FD)",
                      }}
                    >
                      Personality
                    </span>
                  </h2>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
                    Engineering isn&apos;t only about what compiles — it&apos;s about intent.
                    Every component earns its place, every animation has a reason, and every
                    pixel respects the person on the other side of the screen.
                  </p>
                </Reveal>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
