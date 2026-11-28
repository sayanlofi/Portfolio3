"use client";

const TECHS = [
  "C++",
  "TypeScript",
  "React",
  "Next.js",
  "JavaScript",
  "Firebase",
  "Vercel",
  "Git",
];

export default function TechMarquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {TECHS.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-7 font-mono text-sm tracking-wide text-muted/80 transition-colors duration-300 hover:text-white sm:px-9 sm:text-base">
            {t}
          </span>
          <span className="text-accent/60" aria-hidden>
            ◆
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-mask relative overflow-hidden border-y border-white/5 bg-ink py-4">
      <div className="animate-marquee flex w-max">
        {row}
        {row}
        {row}
        {row}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />
    </div>
  );
}
