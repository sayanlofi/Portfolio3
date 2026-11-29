"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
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

function MagneticButton({
  href,
  className,
  children,
  external = false,
}: {
  href: string;
  className: string;
  children: ReactNode;
  external?: boolean;
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.4 });

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.22);
    rawY.set(offsetY * 0.22);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...springHover}
      className={className}
    >
      {children}
    </motion.a>
  );
}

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
              className="[font-family:var(--font-hand)] text-xl font-semibold text-white/85 sm:text-2xl"
            >
              Hey, I&apos;m Sayan Chatterjee — a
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
                className="mt-6 max-w-md [font-family:var(--font-hand)] text-xl leading-relaxed text-white/75 sm:text-2xl"
              >
                Building my life with Coding...
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  href="#projects"
                  className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-black"
                >
                  View Projects →
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/10"
                >
                  Let&apos;s Talk
                </MagneticButton>
                <MagneticButton
                  href="/resume.pdf"
                  external
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/15 hover:text-white"
                >
                  Resume ↗
                </MagneticButton>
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
