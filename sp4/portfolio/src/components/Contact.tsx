"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Container, Reveal, EASE, springHover } from "./ui";

const LINKS = [
  { label: "GitHub", handle: "github.com/sayanlofi", href: "https://github.com/sayanlofi" },
  { label: "Email", handle: "sayanchatterjee.iitjee@gmail.com", href: "mailto:sayanchatterjee.iitjee@gmail.com" },
  { label: "X", handle: "@sayanlofi", href: "https://x.com/sayanlofi" },
  { label: "LinkedIn", handle: "in/sayanlofi", href: "https://www.linkedin.com/in/sayanlofi" },
  { label: "YouTube", handle: "@ghoticnyxar", href: "https://www.youtube.com/@ghoticnyxar" },
];

export default function Contact() {
  const [toast, setToast] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  if (sending) return;
  setSending(true);
  
  const form = e.currentTarget;
  const formData = new FormData(form);
  
  const res = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    }),
  });
  
  if (res.ok) {
    form.reset();
    setToast("Message sent – I'll get back to you soon ⚡");
    setTimeout(() => setToast(null), 4200);
  }
  
  setSending(false);
}

  return (
    <section id="contact" className="scroll-mt-24 pb-20">
      <Container>
        <Reveal>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: EASE }}
            className="relative overflow-hidden rounded-[28px] border border-white/10 sm:rounded-[36px]"
            style={{
              background:
                "linear-gradient(135deg, #FF5C00 0%, #FF7A00 30%, #7CB342 70%, #2E7D32 100%)",
            }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(700px 300px at 15% 0%, rgba(255,255,255,0.22), transparent 65%)",
              }}
            />

            <div className="relative p-7 sm:p-10 lg:p-14">
              {/* Heading block */}
              <Reveal>
                <h2 className="text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-none tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.25)]">
                  Contact
                </h2>
                <p className="mt-4 max-w-lg text-lg font-medium tracking-tight text-white/90 sm:text-xl">
                  Let&apos;s ship something unforgettable together.
                </p>
              </Reveal>

              {/* Split: links + form */}
              <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Left — links */}
                <Reveal delay={0.1}>
                  <h3 className="text-2xl [font-family:var(--font-hand)] text-white sm:text-3xl">
                    Have an Idea or Role
                    <br />
                    in Mind?
                  </h3>
                  <ul className="mt-8 space-y-1">
                    {LINKS.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          target={l.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 rounded-xl border border-white/20 bg-black/15 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-black/30"
                        >
                          <span className="text-sm font-semibold uppercase tracking-widest text-white">
                            {l.label}
                          </span>
                          <span className="flex items-center gap-2 truncate font-mono text-xs text-white/85 transition-transform duration-300 group-hover:translate-x-1 sm:text-sm">
                            <span className="truncate">{l.handle}</span>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden
                              className="h-4 w-4 shrink-0"
                            >
                              <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* Right — form */}
                <Reveal delay={0.2}>
                  <form
                    onSubmit={onSubmit}
                    className="rounded-2xl border border-white/25 bg-black/25 p-6 backdrop-blur-md sm:p-7"
                  >
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/85"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full rounded-lg border border-white/25 bg-black/30 px-4 py-3 [font-family:var(--font-hand)] text-sm text-white placeholder-white/45 outline-none transition-all duration-300 focus:border-white/70 focus:bg-black/45"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/85"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@gmail.com"
                          className="w-full rounded-lg border border-white/25 bg-black/30 px-4 py-3 [font-family:var(--font-hand)] text-sm text-white placeholder-white/45 outline-none transition-all duration-300 focus:border-white/70 focus:bg-black/45"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/85"
                        >
                          Message
                        </label>
                        <textarea
                   id="message"
                   name="message"
                   required
                   rows={4}
                   placeholder="Tell me about the build…"
                   className="w-full resize-none rounded-lg border border-white/25 bg-black/30 px-4 py-3 [font-family:var(--font-hand)] text-sm text-white placeholder-white/45 outline-none transition-all duration-300 focus:border-white/70 focus:bg-black/45"
                />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      {...springHover}
                      disabled={sending}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70"
                    >
                      {sending ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                            className="h-4 w-4"
                          >
                            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </>
                      )}
                    </motion.button>
                  </form>
                </Reveal>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </Container>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full border border-accent/40 bg-surface px-6 py-3.5 shadow-[0_16px_50px_-12px_rgba(255,92,0,0.5)] sm:left-auto sm:right-6 sm:translate-x-0"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#050505"
                strokeWidth="3"
                aria-hidden
                className="h-3.5 w-3.5"
              >
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-sm font-medium text-white">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
