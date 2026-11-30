"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Reveal, SectionLabel } from "./ui";
import TiltCard from "./TiltCard";

export default function About() {
  const [isBioOpen, setIsBioOpen] = useState(false);

  return (
    <section id="about" className="scroll-mt-24 pb-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left — giant statement */}
          <div>
            <Reveal>
              <SectionLabel>About</SectionLabel>
              <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.03] tracking-tight text-white">
                Problem Solver.
                <br />
                Web Builder.
                <br />
                <span className="text-accent">Vibe Coder.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                I&apos;m grinding <span className="text-white">DSA in C++</span> — sharpening
                logic in problems and The rest of the time I&apos;m building{" "}
                <span className="text-white">fast React &amp; Next.js apps</span> shipped on Vercel.
              </p>
            </Reveal>

            {/* Stat strip */}
            <Reveal delay={0.25}>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {[
                  { k: "DSA", v: "C++ First" },
                  { k: "Stack", v: "Next / React" },
                  { k: "Ship", v: "Vercel" },
                ].map((s) => (
                  <div key={s.k}>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                      {s.k}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white sm:text-base">{s.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right — portrait (click to open rolling About Me modal) */}
          <Reveal delay={0.1} className="lg:justify-self-end">
            <div
              onClick={() => setIsBioOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsBioOpen(true);
                }
              }}
              aria-label="Open full About Me README"
              className="cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <TiltCard intensity={7} className="w-full max-w-md rounded-[28px] border border-white/10 bg-surface">
                <div className="relative overflow-hidden rounded-[28px]">
                  <img
                    src="/images/sayan-pubg-anime.jpeg"
                    alt="Stylized developer portrait lit in orange"
                    className="h-[440px] w-full object-cover object-center sm:h-[520px]"
                  />
                  {/* Gradient wash */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(5,5,5,0.45) 0%, transparent 30%, rgba(5,5,5,0.75) 100%)",
                    }}
                    aria-hidden
                  />
                  {/* "About me" tag */}
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                    About me
                  </span>
                  {/* Bottom name plate */}
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="font-mono text-xs tracking-widest text-accent">@sayanlofi</p>
                    <p className="mt-1 text-lg font-semibold tracking-tight text-white">
                      Sayan Chatterjee
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Rolling Pop-Up Modal — GitHub README About Me */}
      <AnimatePresence>
        {isBioOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBioOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.2, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.2, rotate: 180, opacity: 0 }}
              transition={{ type: "spring", stiffness: 210, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-surface p-6 text-left shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setIsBioOpen(false)}
                aria-label="Close About Me modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm text-white/80 transition hover:border-accent hover:bg-accent hover:text-white"
              >
                ✕
              </button>

              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                sayanlofi / README.md
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                About Me
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                Welcome to my Coding Sketchbook
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Somewhere between lines of code and endless possibilities, I found something worth
                building every day. Every keystroke tells a story, every bug sharpens intuition,
                and every project adds another chapter to my journey with tech.
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                <li>
                  <strong className="text-white">Primary Focus:</strong> Grinding Data Structures
                  &amp; Algorithms (DSA) in{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-accent">
                    C++
                  </code>{" "}
                  to build rock-solid problem-solving fundamentals.
                </li>
                <li>
                  <strong className="text-white">Leveling Up In:</strong>{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    TypeScript
                  </code>{" "}
                  ·{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    React
                  </code>{" "}
                  ·{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    Next.js
                  </code>{" "}
                  ·{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    JavaScript
                  </code>{" "}
                  ·{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    HTML
                  </code>
                </li>
                <li>
                  <strong className="text-white">Shipped &amp; Familiar With:</strong> Vibe coding,{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    Git
                  </code>{" "}
                  workflows,{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    Vercel
                  </code>{" "}
                  deployments, and{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                    Firebase
                  </code>{" "}
                  Auth.
                </li>
                <li>
                  <strong className="text-white">Off-Clock Fuel:</strong> Anime enthusiast, lo-fi
                  coding vibes, and experimenting with web builds.
                </li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
