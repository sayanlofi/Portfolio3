"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionLabel } from "./ui";

const CARDS = [
  {
    title: "Full-Stack Web Apps",
    desc: "End-to-end products built with Next.js, React, and TypeScript — wired with Firebase Auth and deployed seamlessly on Vercel.",
    tags: ["Next.js", "React", "TypeScript", "Firebase", "Vercel"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Interactive & 3D Interfaces",
    desc: "Smooth Framer Motion choreography and real-time 3D visuals with React Three Fiber. Responsive UI that feels alive.",
    tags: ["Framer Motion", "Three.js", "R3F", "Tailwind"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path d="M12 2.5l8 4.5v9l-8 4.5-8-4.5v-9l8-4.5z" strokeLinejoin="round" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Algorithms & Core Logic",
    desc: "Efficient problem-solving with clean data structures and high-performance C++ / Python logic — the engine behind everything I ship.",
    tags: ["C++", "Python", "DSA", "Complexity"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="6" cy="6" r="2.4" />
        <circle cx="18" cy="6" r="2.4" />
        <circle cx="12" cy="18" r="2.4" />
        <path d="M7.7 7.7l2.9 8M16.3 7.7l-2.9 8M8.4 6h7.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Capabilities() {
  return (
    <section className="pb-20">
      <Container>
        <Reveal>
          <SectionLabel>Capabilities</SectionLabel>
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white">
            What I Can Build For You
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative flex h-full flex-col rounded-xl border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-accent/40"
              >
                {/* Hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(250px circle at 50% 0%, rgba(255,92,0,0.12), transparent 70%)",
                  }}
                />
                
                {/* Icon */}
                <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-ink group-hover:shadow-[0_0_24px_rgba(255,92,0,0.4)]">
                  {c.icon}
                </span>

                <h3 className="relative mt-5 text-base font-semibold tracking-tight text-white">
                  {c.title}
                </h3>
                <p className="relative mt-2 flex-1 text-[13px] leading-relaxed text-muted">
                  {c.desc}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/5 px-2 py-1 font-mono text-[10px] tracking-wide text-muted transition-colors duration-300 group-hover:text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
