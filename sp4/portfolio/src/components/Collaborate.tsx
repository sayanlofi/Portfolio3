"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionLabel, springHover } from "./ui";

const STANDARD =
  "flex h-full flex-col rounded-2xl border border-white/10 bg-surface p-7 transition-all duration-300";

export default function Collaborate() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <SectionLabel>Collaborate</SectionLabel>
          <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-tight tracking-tight text-white">
            Ways We Can Collaborate
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {/* Card 1 — Frontend & UI */}
          <Reveal delay={0}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={`${STANDARD} hover:border-white/25`}
            >
              <span className="font-mono text-xs text-accent">01 / design</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                Frontend &amp; UI
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                Custom landing pages, 3D animations, Tailwind + Framer Motion builds, and
                responsive polish down to the last breakpoint.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-5 text-sm text-muted">
                {["Landing pages & portfolios", "3D + motion design systems", "Pixel-perfect responsive UI"].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </motion.div>
          </Reveal>

          {/* Card 2 — highlighted orange */}
          <Reveal delay={0.1}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="flex h-full flex-col rounded-2xl bg-accent p-7 text-ink shadow-[0_20px_60px_-20px_rgba(255,92,0,0.55)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-ink/70">02 / product</span>
                <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                  Most picked
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">Full-Stack MVP</h3>
              <p className="mt-4 flex-1 text-sm font-medium leading-relaxed text-ink/85">
                From idea to a live, usable product — fast.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-ink/20 pt-5 text-sm font-medium text-ink">
                {[
                  "Complete Next.js + TypeScript web app",
                  "Firebase Auth & database integration",
                  "Vercel deployment & previews",
                  "Interactive, animated UI",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0"
                    >
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#contact"
                {...springHover}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Start a Project →
              </motion.a>
            </motion.div>
          </Reveal>

          {/* Card 3 — Custom Tools & Bots */}
          <Reveal delay={0.2}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={`${STANDARD} hover:border-white/25`}
            >
              <span className="font-mono text-xs text-accent">03 / automation</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                Custom Tools &amp; Bots
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                Automation scripts, custom web utilities, API integrations, and performance
                optimization for the boring stuff that slows teams down.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-5 text-sm text-muted">
                {["Scripts & internal utilities", "API integrations", "Performance audits & fixes"].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
