"use client";

import { Container, Reveal, SectionLabel } from "./ui";

const HIGHLIGHTS = [
  {
    n: "01",
    title: "C++ DSA Problem Solving",
    sub: "Core Algorithms & Logic",
    href: null,
  },
  {
    n: "02",
    title: "Full-Stack Web Shipments",
    sub: "Next.js, React & Firebase",
    href: null,
  },
  {
    n: "03",
    title: "Interactive 3D & PWA Experiments",
    sub: "Vercel Live Builds",
    href: null,
  },
  {
    n: "04",
    title: "Open-Source & Git Workflows",
    sub: "github.com/sayanlofi",
    href: "https://github.com/sayanlofi",
  },
];

export default function Milestones() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <SectionLabel>Track Record</SectionLabel>
          <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-tight tracking-tight text-white">
            Milestones, Grind &amp; Execution
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left — glowing node graph visual */}
          <Reveal>
            <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-surface">
              <img
                src="/images/nodes.jpg"
                alt="Abstract glowing neon 3D node graph"
                className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[400px]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,5,5,0.25) 0%, transparent 40%, rgba(5,5,5,0.7) 100%)",
                }}
              />
              <span className="absolute bottom-5 left-5 rounded-full border border-accent/40 bg-black/60 px-4 py-1.5 font-mono text-[11px] tracking-widest text-accent backdrop-blur-sm">
                execution_map.png
              </span>
            </div>
          </Reveal>

          {/* Right — highlight rows */}
          <Reveal delay={0.12}>
            <ul className="border-t border-white/10">
              {HIGHLIGHTS.map((h) => {
                const inner = (
                  <>
                    <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-ink/70">
                      {h.n}
                    </span>
                    <span className="flex-1">
                      <span className="block text-base font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-ink sm:text-lg">
                        {h.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted transition-colors duration-300 group-hover:text-ink/75">
                        {h.sub}
                      </span>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                      className="h-5 w-5 shrink-0 -translate-x-2 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                );

                const base =
                  "group flex items-center gap-5 border-b border-white/10 px-4 py-6 -mx-4 transition-colors duration-300";

                return (
                  <li key={h.n}>
                    {h.href ? (
                      <a
                        href={h.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${base} hover:bg-accent`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={`${base} hover:bg-accent`}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              hover a row →
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
