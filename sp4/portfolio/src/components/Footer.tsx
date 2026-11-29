"use client";

import { motion } from "framer-motion";

// Add your actual links here
const socialLinks = [
  { name: "GitHub", href: "https://github.com/sayanlofi" },
  { name: "Twitter", href: "https://twitter.com/sayanlofi" },
  { name: "LinkedIn", href: "https://linkedin.com/in/sayanlofi" },
  { name: "Email", href: "mailto:hello@sayanlofi.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 px-5 sm:px-8">
        
        {/* Monogram echo */}
        <motion.a
          href="#home"
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="flex items-center gap-1 font-mono text-xs font-bold tracking-widest"
        >
          <span className="text-white/80">SAYAN</span>
          <span className="text-accent">{"//"}</span>
          <span className="text-white/80">LOFI</span>
        </motion.a>

        {/* Social / Quick Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              {link.name}
            </motion.a>
          ))}
        </nav>

        {/* Decorative dots */}
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-1 w-1 rounded-full bg-accent/70" />
          <span className="h-1 w-1 rounded-full bg-accent/40" />
          <span className="h-1 w-1 rounded-full bg-accent/20" />
        </div>

        {/* Copyright */}
        <p className="font-mono text-[11px] leading-relaxed text-muted sm:text-xs">
          © {new Date().getFullYear()} Sayan Chatterjee (@sayanlofi). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
