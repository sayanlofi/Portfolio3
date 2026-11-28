"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionLabel, EASE } from "./ui";

const PROJECTS = [
  {
    n: "01",
    title: "Coding Sketchbook 3D",
    desc: "A WebGL canvas where sketches, shapes and code collide — drawn live in the browser.",
    tags: ["Three.js", "React", "WebGL"],
    img: "/images/proj1.jpg",
  },
  {
    n: "02",
    title: "Realtime News & Media PWA",
    desc: "Installable PWA streaming live headlines with offline caching and Firebase-backed feeds.",
    tags: ["Next.js", "PWA", "Firebase"],
    img: "/images/proj2.jpg",
  },
  {
    n: "03",
    title: "Interactive Browser Game Engine",
    desc: "A tiny engine with input handling, game loops and physics-ready primitives — playable on the web.",
    tags: ["TypeScript", "Canvas", "Game Loop"],
    img: "/images/proj3.jpg",
  },
  {
    n: "04",
    title: "Developer Terminal Portfolio",
    desc: "A CLI-styled portfolio experience with commands, themes and a lo-fi soul.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    img: "/images/proj4.jpg",
  },
];

const PLATFORMS = [
  "Next.js & React",
  "C++ & Algorithms",
  "Firebase & Cloud",
  "Vercel & Git",
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 pb-24">
      <Container>
        <Reveal>
          <SectionLabel>Selected Work</SectionLabel>
          <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-tight tracking-tight text-white">
            Latest Projects &amp; Shipped Code
          </h2>
        </Reveal>

        {/* 2x2 bento grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.n} delay={(i % 2) * 0.1}>
              <motion.a
                href="https://github.com/sayanlofi"
                target="_blank"
                rel="noopener noreferrer"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={{
                  hidden: { opacity: 0, y: 34 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                }}
                className="group relative block h-full overflow-hidden rounded-2xl border border-white/10"
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                {/* Overlays */}
                <div
                  aria-hidden
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,5,5,0.30) 0%, rgba(5,5,5,0.10) 35%, rgba(5,5,5,0.88) 100%)",
                  }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-accent/0 transition-colors duration-500 group-hover:bg-accent/10"
                />

                {/* Content */}
                <div className="relative flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[340px] sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-white/60 transition-colors group-hover:text-accent">
                      {p.n}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden
                        className="h-4 w-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      >
                        <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
                      {p.desc}
                    </p>
                    {/* Tech tags — bottom left */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] tracking-wide text-white/85 backdrop-blur-sm transition-colors duration-300 group-hover:border-accent/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>

        {/* Core technologies strip */}
        <Reveal delay={0.15}>
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {PLATFORMS.map((t) => (
              <div
                key={t}
                className="group flex items-center justify-center gap-3 bg-ink px-4 py-6 text-center transition-colors duration-300 hover:bg-surface"
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-accent/60 transition-all duration-300 group-hover:scale-125 group-hover:bg-accent"
                />
                <span className="text-sm font-medium text-muted transition-colors duration-300 group-hover:text-white">
                  {t}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
