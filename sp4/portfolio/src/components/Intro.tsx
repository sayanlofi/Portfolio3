"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionLabel, springHover } from "./ui";
import TiltCard from "./TiltCard";

const CARDS = [
  {
    n: "01",
    title: "Interactive 3D Web UI",
    desc: "React Three Fiber scenes, orbitable visuals and motion-choreographed interfaces that pull users in.",
    tags: ["R3F", "Three.js", "Framer Motion"],
  },
  {
    n: "02",
    title: "Full-Stack PWA & Auth Architecture",
    desc: "Next.js PWAs with Firebase Auth, protected routes and a deployment pipeline on Vercel.",
    tags: ["Next.js", "Firebase", "Vercel"],
  },
  {
    n: "03",
    title: "C++ Algorithms & Problem Solving",
    desc: "A DSA-first mindset in C++ — clean data structures, complexity awareness and fast, correct logic.",
    tags: ["C++", "DSA", "Python"],
  },
];

export default function Intro() {
  return (
    <section className="py-24">
      <Container>
        {/* Split intro */}
        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionLabel>Intro</SectionLabel>
            <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Engineering Experiences
              <br />
              That{" "}
              <span className="text-accent">Scale</span> &amp;{" "}
              <span className="text-accent">Inspire</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              My core focus is <span className="text-white">Data Structures &amp; Algorithms in C++</span> —
              the foundation behind every clean decision I make. I channel that rigor into modern
              full-stack web apps with React, Next.js and Firebase, and push further into{" "}
              <span className="text-white">interactive 3D web experiences</span> where motion, depth
              and personality turn a product into something people remember.
            </p>
            <motion.a
              href="#projects"
              {...springHover}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_0_30px_rgba(255,92,0,0.3)] transition-shadow hover:shadow-[0_0_46px_rgba(255,92,0,0.5)]"
            >
              Explore Projects →
            </motion.a>
          </Reveal>
        </div>

        {/* 3-column tilt showcase cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.1}>
              <TiltCard className="group h-full rounded-2xl border border-white/10 bg-surface">
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(400px circle at 50% 0%, rgba(255,92,0,0.16), transparent 65%)",
                  }}
                  aria-hidden
                />
                <div className="relative flex h-full min-h-[290px] flex-col p-7">
                  <span className="font-mono text-xs text-accent">{c.n}</span>
                  <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
