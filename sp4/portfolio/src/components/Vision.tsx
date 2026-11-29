"use client";

import { motion } from "framer-motion";
import { Container, Reveal, EASE } from "./ui";

// Typing animation for the command
const TYPING_TEXT = "@sayanlofi";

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
            className="relative overflow-hidden rounded-2xl border border-[#FF5C00]/30 px-5 py-4 sm:px-7 sm:py-5"
            style={{
              background:
                "linear-gradient(135deg, #1a0a00 0%, #2d1200 30%, #1a0800 60%, #0a0400 100%)",
              boxShadow: "0 0 40px rgba(255, 92, 0, 0.08), inset 0 1px 0 rgba(255, 92, 0, 0.1)",
            }}
          >
            {/* Subtle orange grid */}
            <div
              className="bg-grid pointer-events-none absolute inset-0 opacity-15"
              aria-hidden
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,92,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,92,0,0.1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Animated orange glow orbs */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(255,92,0,0.25), transparent 70%)" }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(255,140,0,0.2), transparent 70%)" }}
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Rotating wireframe — now orange-tinted */}
            <motion.svg
              aria-hidden
              viewBox="0 0 120 120"
              className="absolute right-2 top-1/2 hidden h-16 w-16 -translate-y-1/2 text-[#FF5C00]/40 sm:block"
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
              {/* Terminal one-liner with typing animation */}
              <p className="font-mono text-xs leading-relaxed sm:text-sm">
                <span className="text-[#FF9A5C]"> Sayan Chatterjee </span>
                <span className="text-white/90">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: `${TYPING_TEXT.length * 0.52}rem` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                    className="inline-block overflow-hidden whitespace-nowrap"
                  >
                    {TYPING_TEXT}
                  </motion.span>
                  <motion.span
                    className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[#FF5C00]"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                </span>
              </p>

              {/* Tagline */}
              <p className="max-w-xl text-[13px] leading-relaxed text-white/70 sm:text-right">
                Code with <span className="font-semibold text-[#FF9A5C]">precision</span> &{" "}
                <span className="font-semibold text-[#FF9A5C]">personality</span> — every component
                earns its place.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
