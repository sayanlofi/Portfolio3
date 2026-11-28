"use client";

import { Container, Reveal, SectionLabel } from "./ui";
import TiltCard from "./TiltCard";

export default function About() {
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
                By day I&apos;m grinding <span className="text-white">DSA in C++</span> — sharpening
                logic one problem at a time. The rest of the time I&apos;m building{" "}
                <span className="text-white">fast React &amp; Next.js apps</span> shipped on Vercel,
                blending <span className="text-white">lo-fi / anime-inspired aesthetics</span> with
                solid engineering, so the work looks as good as it performs.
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

          {/* Right — portrait */}
          <Reveal delay={0.1} className="lg:justify-self-end">
            <TiltCard intensity={7} className="w-full max-w-md rounded-[28px] border border-white/10 bg-surface">
              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src="/images/portrait.jpg"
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
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
