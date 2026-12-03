"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [timeText, setTimeText] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      setTimeText(new Date().toLocaleTimeString());
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-white/5 bg-ink py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center sm:px-8">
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

        <p className="font-mono text-[11px] leading-relaxed text-muted sm:text-xs">
          © 2026 Sayan Chatterjee (
          <a
            href="https://github.com/sayanlofi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 underline-offset-4 transition hover:text-accent hover:underline"
          >
            @sayanlofi
          </a>
          )
          {timeText && (
            <>
              {" | "}
              <span suppressHydrationWarning>{timeText}</span>
            </>
          )}
        </p>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1 w-1 rounded-full bg-accent/70" />
          <span className="h-1 w-1 rounded-full bg-accent/40" />
          <span className="h-1 w-1 rounded-full bg-accent/20" />
        </div>
      </div>
    </footer>
  );
}
