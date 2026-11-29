"use client";

import { motion } from "framer-motion";
import { Container, Reveal, EASE } from "./ui";

export default function Vision() {
  return (
    <section className="pb-16">
      <Container>
        <Reveal>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-white/10 px-5 py-4 sm:px-7 sm:py-5"
            style={{
              background:
                "linear-gradient(135deg, #3B0764 0%, #4C1D95 40%, #1E3A8A 80%, #172554 100%)",
            }}
          >
            {/* lighter grid + single glow — enough texture, no drama */}
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%)" }}
            />

            {/* wireframe kept as a tiny corner accent, not a hero element */}
            <motion.svg
              aria-hidden
              viewBox="0 0 120 120"
              className="absolute right-2 top-1/2 hidden h-16 w-16 -translate-y-1/2 text-cyan-300/40 sm:block"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <polygon points="60,8 108,36 108,84 60,112 12,84 12,36" />
                <polygon points="60,8 60,112 12,36 108,36 12,84 108,84" opacity="0.5" />
                <circle cx="60" cy="60" r="14" opacity="0.8" />
              </g>
            </motion.svg>

            <div className="relative flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              {/* terminal one-liner — the brand signature */}
              <p className="font-mono text-xs leading-relaxed sm:text-sm">
                <span className="text-cyan-300">sayan@dev:~$ </span>
                <span className="text-white/90">ship --vibe</span>
                <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-cyan-300" />
              </p>

              {/* the whole philosophy, compressed to one scannable line */}
              <p className="max-w-xl text-[13px] leading-relaxed text-white/70 sm:text-right">
                Code with <span className="font-semibold text-white">precision</span> &{" "}
                <span className="font-semibold text-white">personality</span> — every component
                earns its place.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
