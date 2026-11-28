"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Container, EASE, springHover } from "./ui";
import TechMarquee from "./TechMarquee";

const HeroCube = dynamic(() => import("./HeroCube"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-16 w-16 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section id="home" className="pt-24 sm:pt-28">
      <Container>
        {/* Massive gradient hero card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative overflow-hidden rounded-[28px] border border-white/10 sm:rounded-[36px]"
          style={{
            background:
              "radial-gradient(120% 130% at 85% 15%, #FF5C00 0%, #E63A00 28%, #8E1E00 52%, #2B0D04 76%, #0A0A0A 100%)",
          }}
        >
          {/* subtle grid overlay */}
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />

          <div className="relative grid items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-4 lg:px-14 lg:py-20">
            {/* Left copy */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
                className="font-mono text-sm tracking-wide text-white/85 sm:text-base"
              >
                Hey, I&apos;m Sayan — a
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.8, ease: EASE }}
                className="mt-3 text-[clamp(2.6rem,8.5vw,5.75rem)] font-semibold leading-[0.98] tracking-tight text-white"
              >
                Software
                <br />
                Developer
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: EASE }}
                className="mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg"
              >
                Clean architecture, bold interfaces, and code that feels alive.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href="#projects"
                  {...springHover}
                  className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-black"
                >
                  View Projects →
                </motion.a>
                <motion.a
                  href="#contact"
                  {...springHover}
                  className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/10"
                >
                  Let&apos;s Talk
                </motion.a>
              </motion.div>
            </div>

            {/* Right — interactive 3D cube */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45, duration: 1, ease: EASE }}
              className="h-[300px] w-full sm:h-[380px] lg:h-[460px]"
            >
              <HeroCube />
            </motion.div>
          </div>

          {/* Drag hint */}
          <span className="pointer-events-none absolute bottom-4 right-5 hidden font-mono text-[11px] text-white/40 lg:block">
            drag to orbit ⦿
          </span>
        </motion.div>
      </Container>

      {/* Tech stack marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-10"
      >
        <TechMarquee />
      </motion.div>
    </section>
  );
}
