"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionLabel } from "./ui";

const CAPABILITIES = [
  {
    title: "Full-Stack Engineering",
    desc: "Architecting scalable web apps with Next.js and TypeScript. From secure Firebase backends to performant, automated Vercel deployments.",
    tags: ["Next.js", "TypeScript", "Firebase", "Node.js"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Frontend & UX",
    desc: "Crafting accessible, highly interactive interfaces. Blending modern UI with smooth animations and 3D elements for seamless user experiences.",
    tags: ["React", "Tailwind", "Framer Motion", "Three.js"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path d="M12 2.5l8 4.5v9l-8 4.5-8-4.5v-9l8-4.5z" strokeLinejoin="round" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "DSA & Optimization",
    desc: "Writing clean, highly optimized logic using C++ and Python. Focused on efficient data structures, complexity analysis, and system performance.",
    tags: ["C++", "Python", "DSA", "Algorithms"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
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
    <section className="pb-24">
      <Container>
        <Reveal>
          <SectionLabel>Core Competencies</SectionLabel>
          <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-tight tracking-tight text-white">
            Engineering Solutions That Scale
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-surface p-7 transition-colors duration-300 hover:border-accent/40"
              >
                {/* Hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(340px circle at 50% -10%, rgba(255,92,0,0.14), transparent 70%)",
                  }}
                />
                
                {/* Icon */}
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink group-hover:shadow-[0_0_28px_rgba(255,92,0,0.45)]">
                  {card.icon}
                </span>

                <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-white">
                  {card.title}
                </h3>
                
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {card.desc}
                </p>

                <div className="relative mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted transition-colors duration-300 group-hover:text-white"
                    >
                      {tag}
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
