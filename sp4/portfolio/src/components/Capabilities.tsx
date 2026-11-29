"use client";

import { Container, Reveal, SectionLabel } from "./ui";

const CAPABILITIES = [
  {
    title: "Full-Stack Web & PWAs",
    desc: "Build responsive web apps and Progressive Web Apps with React, Next.js, and TypeScript, backed by authentication, data APIs, and clean state management.",
    stack: ["TypeScript", "React", "Next.js", "Firebase", "REST / JSON"],
  },
  {
    title: "DSA & Problem Solving",
    desc: "Write clean, time- and space-conscious solutions in C++ and Python using core data structures, graphs, recursion, and dynamic programming.",
    stack: ["C++", "Python", "Data Structures", "Algorithms"],
  },
  {
    title: "Shipping, Git & Deployment",
    desc: "Take projects from local code to live production with Git workflows, environment setup, performance checks, and continuous Vercel deployments.",
    stack: ["Git / GitHub", "Vercel", "Linux / CLI", "Performance"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-16">
      <Container>
        <Reveal>
          <SectionLabel>Core Capabilities</SectionLabel>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Engineering focus for software roles
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-surface p-5 transition-colors duration-200 hover:border-white/25"
            >
              <div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
