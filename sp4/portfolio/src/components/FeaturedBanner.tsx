"use client";

import { motion } from "framer-motion";
import { Container, Reveal, EASE } from "./ui";

export default function FeaturedBanner() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            className="group relative overflow-hidden rounded-[28px] border border-white/10 sm:rounded-[36px]"
          >
            {/* Background visual */}
            <motion.img
              variants={{
                hidden: { scale: 1.12, opacity: 0 },
                show: { scale: 1, opacity: 1, transition: { duration: 1.1, ease: EASE } },
              }}
              src="/images/banner.jpg"
              alt="Abstract glowing wireframe terrain"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
            />
            {/* Dark overlay for legibility */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.25) 45%, rgba(5,5,5,0.85) 100%)",
              }}
              aria-hidden
            />
            <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />

            {/* Content */}
            <div className="relative flex min-h-[340px] flex-col justify-between gap-10 p-7 sm:min-h-[420px] sm:p-10 lg:flex-row lg:items-end">
              <motion.div variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/15 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  Featured Build
                </span>
                <h2 className="mt-5 text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-none tracking-tight text-white">
                  Projects
                </h2>
              </motion.div>

              <motion.p
                variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                className="max-w-sm border-l-2 border-accent pl-5 text-lg font-medium leading-snug tracking-tight text-white sm:text-xl lg:text-right lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-5"
              >
                Turning Complex Ideas Into Shipped Software
              </motion.p>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
