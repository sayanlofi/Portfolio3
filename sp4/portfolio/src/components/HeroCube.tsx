"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Palette (same as the cube)                                         */
/* ------------------------------------------------------------------ */
const ORANGE = "#FF5C00";
const RED = "#FF2D00";
const PEACH = "#FFB27A";
const INK = "#0A0A0A";
const DARK = "#1B0E08"; // hoodie / chair fill
const PANTS = "#140A06";
const WHITE = "#F5EDE6";

/* ------------------------------------------------------------------ */
/*  The code that gets "typed" on the floating screen                  */
/*  Edit these lines to show anything you like (keep each ≤ 20 chars)  */
/* ------------------------------------------------------------------ */
type Seg = [text: string, color: string];
type CodeLine = { indent: number; segs: Seg[] };

const CODE: CodeLine[] = [
  { indent: 0, segs: [["const ", ORANGE], ["vibe ", WHITE], ["= ", WHITE], ['"lofi"', PEACH], [";", WHITE]] },
  { indent: 0, segs: [["while ", ORANGE], ["(alive) {", WHITE]] },
  { indent: 1, segs: [["code", "#FFD2B0"], ["();", WHITE]] },
  { indent: 1, segs: [["listen", "#FFD2B0"], ["(vibe);", WHITE]] },
  { indent: 1, segs: [["ship", "#FFD2B0"], ["();", WHITE]] },
  { indent: 0, segs: [["}", WHITE]] },
];

const TOTAL_CHARS = CODE.reduce(
  (sum, l) => sum + l.segs.reduce((s, [t]) => s + t.length, 0),
  0,
);

/* Types one character at a time, pauses, then restarts */
function useTyper(total: number) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setN(total);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const tick = (i: number) => {
      setN(i);
      if (i < total) timer = setTimeout(() => tick(i + 1), 45 + Math.random() * 95);
      else timer = setTimeout(() => tick(0), 3200);
    };
    tick(0);
    return () => clearTimeout(timer);
  }, [total]);

  return n;
}

/* A limb = orange outline + dark fill, round caps */
function Limb({ d, w }: { d: string; w: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={ORANGE} strokeWidth={w + 3} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={PANTS} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const NOTES: { ch: string; x: number; y: number; dx: number; rot: number; delay: number; size: number }[] = [
  { ch: "♪", x: 200, y: 142, dx: -70, rot: -18, delay: 0, size: 22 },
  { ch: "♫", x: 218, y: 150, dx: 22, rot: 14, delay: 1.1, size: 24 },
  { ch: "♩", x: 186, y: 152, dx: -34, rot: -8, delay: 2.2, size: 20 },
  { ch: "♬", x: 226, y: 146, dx: 64, rot: 20, delay: 3.2, size: 22 },
];

const EQ_COUNT = 12;

export default function CodingBoy({ className = "" }: { className?: string }) {
  const typed = useTyper(TOTAL_CHARS);

  /* Work out what is visible so far + which line holds the caret */
  let remaining = typed;
  const lines: { line: CodeLine; segs: Seg[]; active: boolean }[] = [];
  let activeIdx = -1;
  for (let i = 0; i < CODE.length; i++) {
    if (remaining <= 0 && i > 0) break;
    const visible: Seg[] = [];
    for (const [t, c] of CODE[i].segs) {
      if (remaining <= 0) break;
      visible.push([t.slice(0, remaining), c]);
      remaining -= t.length;
    }
    lines.push({ line: CODE[i], segs: visible, active: false });
    activeIdx = i;
    if (remaining <= 0) break;
  }
  if (activeIdx >= 0) lines[activeIdx].active = true;

  const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* soft orange glow behind the scene (same as the cube) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 55%, rgba(255,92,0,0.32), rgba(255,45,0,0.10) 45%, transparent 70%)",
        }}
      />

      <svg
        viewBox="0 0 660 480"
        role="img"
        aria-label="Illustration of a developer in headphones typing code while music plays"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <style>{`
          .bw-wave{transform-origin:197px 198px;opacity:0;animation:bw-wave 3s cubic-bezier(.2,.6,.3,1) infinite}
          @keyframes bw-wave{0%{transform:scale(.5);opacity:.85}100%{transform:scale(4);opacity:0}}

          .bw-note{opacity:0;animation:bw-note 4.4s ease-out infinite}
          @keyframes bw-note{
            0%{transform:translate(0,0) rotate(0);opacity:0}
            15%{opacity:1}
            100%{transform:translate(var(--dx),-95px) rotate(var(--rot));opacity:0}
          }

          .bw-eq{transform-box:fill-box;transform-origin:center;animation:bw-eq .8s ease-in-out infinite alternate}
          @keyframes bw-eq{from{transform:scaleY(.18)}to{transform:scaleY(1)}}

          .bw-bob{transform-origin:203px 238px;animation:bw-bob .86s ease-in-out infinite alternate}
          @keyframes bw-bob{from{transform:rotate(-1.6deg)}to{transform:rotate(2.2deg)}}

          .bw-pulse{transform-origin:197px 198px;animation:bw-pulse .86s ease-in-out infinite alternate}
          @keyframes bw-pulse{to{transform:scale(1.25)}}

          .bw-fore{transform-origin:230px 296px;animation:bw-fore .32s ease-in-out infinite alternate}
          @keyframes bw-fore{from{transform:rotate(-1.8deg)}to{transform:rotate(2.2deg)}}

          .bw-hand{animation:bw-tap .9s linear infinite}
          @keyframes bw-tap{
            0%,100%{transform:translateY(0)}12%{transform:translateY(-3px)}24%{transform:translateY(0)}
            38%{transform:translateY(-2.5px)}50%{transform:translateY(0)}66%{transform:translateY(-3px)}78%{transform:translateY(0)}
          }

          .bw-steam{opacity:0;animation:bw-steam 3s ease-out infinite}
          @keyframes bw-steam{0%{transform:translateY(0);opacity:0}20%{opacity:.7}100%{transform:translateY(-26px);opacity:0}}

          .bw-float{animation:bw-float 5s ease-in-out infinite alternate}
          @keyframes bw-float{to{transform:translateY(-6px)}}

          .bw-caret{animation:bw-blink 1s steps(1) infinite}
          @keyframes bw-blink{50%{opacity:0}}

          @media (prefers-reduced-motion: reduce){
            .bw-wave,.bw-note,.bw-eq,.bw-bob,.bw-pulse,.bw-fore,.bw-hand,.bw-steam,.bw-float,.bw-caret{animation:none!important}
          }
        `}</style>

        <defs>
          <filter id="bw-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="bw-floor" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={ORANGE} stopOpacity="0.35" />
            <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ---------- floor ---------- */}
        <ellipse cx="330" cy="442" rx="290" ry="18" fill="url(#bw-floor)" />
        <line x1="40" y1="440" x2="640" y2="440" stroke={ORANGE} strokeOpacity="0.35" strokeWidth="2" />

        {/* ---------- music signal (behind the boy) ---------- */}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            className="bw-wave"
            cx="197"
            cy="198"
            r="20"
            fill="none"
            stroke={ORANGE}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            style={{ animationDelay: `${i * 1}s` }}
          />
        ))}

        {/* equalizer that fades out to the left */}
        {Array.from({ length: EQ_COUNT }).map((_, i) => (
          <rect
            key={i}
            className="bw-eq"
            x={20 + i * 11}
            y={173}
            width="6"
            height="50"
            rx="3"
            fill={i % 4 === 0 ? PEACH : ORANGE}
            opacity={0.1 + (i / (EQ_COUNT - 1)) * 0.8}
            style={{
              animationDuration: `${0.45 + ((i * 37) % 5) * 0.12}s`,
              animationDelay: `${-(i * 0.17)}s`,
            }}
          />
        ))}

        {/* ---------- chair ---------- */}
        <path d="M138,352 C128,320 126,290 134,262" fill="none" stroke={ORANGE} strokeWidth="15" strokeLinecap="round" />
        <path d="M138,352 C128,320 126,290 134,262" fill="none" stroke={DARK} strokeWidth="11" strokeLinecap="round" />
        <rect x="184" y="361" width="8" height="68" fill={DARK} stroke={ORANGE} strokeWidth="1.5" />
        <path d="M140,440 L188,428 L236,440" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="128" y="352" width="122" height="9" rx="4.5" fill={DARK} stroke={ORANGE} strokeWidth="1.8" />

        {/* ---------- desk ---------- */}
        <rect x="620" y="328" width="9" height="112" fill={DARK} stroke={ORANGE} strokeWidth="1.5" />
        <rect x="250" y="318" width="390" height="10" rx="3" fill={DARK} stroke={ORANGE} strokeWidth="2" />

        {/* ---------- mug + steam ---------- */}
        <g>
          <rect x="480" y="288" width="26" height="30" rx="5" fill={DARK} stroke={ORANGE} strokeWidth="2" />
          <path d="M506,296 q12,2 0,16" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              className="bw-steam"
              d={`M${487 + i * 7},282 q-4,-7 0,-13 q4,-6 0,-12`}
              fill="none"
              stroke={PEACH}
              strokeWidth="2"
              strokeLinecap="round"
              style={{ animationDelay: `${i * 0.9}s` }}
            />
          ))}
        </g>

        {/* ---------- laptop (side view, screen faces the boy) ---------- */}
        <g filter="url(#bw-glow)">
          <path d="M408,308 L428,222" stroke={ORANGE} strokeWidth="7" strokeLinecap="round" />
        </g>
        <path d="M408,308 L428,222" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <rect x="282" y="306" width="130" height="12" rx="3" fill={DARK} stroke={ORANGE} strokeWidth="2" />
        <line x1="296" y1="310" x2="396" y2="310" stroke={PEACH} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 4" />

        {/* ---------- boy: legs ---------- */}
        <Limb d="M190,346 L276,346" w={26} />
        <Limb d="M276,346 L282,424" w={22} />
        <path d="M262,428 h44 q6,0 6,8 v4 h-56 v-4 q0,-8 6,-8 z" fill={ORANGE} stroke={INK} strokeWidth="1.5" />
        <line x1="262" y1="436" x2="312" y2="436" stroke={WHITE} strokeWidth="2" opacity="0.8" />

        {/* ---------- boy: torso (hoodie) ---------- */}
        <path
          d="M150,352 C144,305 156,262 190,240 L232,248 C238,290 232,320 240,352 Z"
          fill={DARK}
          stroke={ORANGE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* hoodie strings + pocket line */}
        <line x1="208" y1="262" x2="206" y2="292" stroke={PEACH} strokeWidth="2" strokeLinecap="round" />
        <line x1="217" y1="264" x2="217" y2="288" stroke={PEACH} strokeWidth="2" strokeLinecap="round" />
        <path d="M160,330 Q196,340 236,330" fill="none" stroke={ORANGE} strokeOpacity="0.6" strokeWidth="1.8" />

        {/* ---------- boy: arm + hand typing ---------- */}
        <Limb d="M196,254 L230,296" w={19} />
        <g className="bw-fore">
          <Limb d="M230,296 L290,300" w={16} />
          <circle className="bw-hand" cx="297" cy="300" r="8" fill={PEACH} stroke={INK} strokeWidth="1.2" />
        </g>

        {/* ---------- boy: head + headphones (bobs to the beat) ---------- */}
        <g className="bw-bob">
          {/* neck */}
          <rect x="195" y="222" width="16" height="24" rx="6" fill={PEACH} />
          {/* head */}
          <ellipse cx="205" cy="192" rx="30" ry="33" fill={PEACH} />
          {/* nose + mouth */}
          <path d="M234,188 L245,201 L233,204 Z" fill={PEACH} />
          <path d="M222,214 Q228,217 235,212" fill="none" stroke="#8A3A12" strokeWidth="2" strokeLinecap="round" />
          {/* hair */}
          <path
            d="M176,198 C166,158 198,144 228,154 C244,159 248,176 238,184 C228,170 206,168 194,178 C186,184 184,194 186,208 Z"
            fill={INK}
            stroke={ORANGE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* glasses */}
          <circle cx="223" cy="190" r="8.5" fill="rgba(255,255,255,0.1)" stroke={WHITE} strokeWidth="1.8" />
          <line x1="214.5" y1="189" x2="200" y2="187" stroke={WHITE} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="224" cy="190" r="2.3" fill={INK} />
          <path d="M215,180 L229,178" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          {/* headphone band */}
          <path d="M194,183 C184,134 240,138 236,178" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" />
          {/* ear cup */}
          <g filter="url(#bw-glow)">
            <ellipse cx="197" cy="198" rx="12" ry="16" fill={ORANGE} stroke={INK} strokeWidth="3" />
          </g>
          <ellipse className="bw-pulse" cx="197" cy="198" rx="6" ry="9" fill={PEACH} opacity="0.9" />
        </g>

        {/* ---------- floating notes ---------- */}
        {NOTES.map((n, i) => (
          <text
            key={i}
            className="bw-note"
            x={n.x}
            y={n.y}
            fontSize={n.size}
            fill={i % 2 ? PEACH : ORANGE}
            style={
              {
                "--dx": `${n.dx}px`,
                "--rot": `${n.rot}deg`,
                animationDelay: `${n.delay}s`,
              } as CSSProperties
            }
          >
            {n.ch}
          </text>
        ))}

        {/* ---------- floating holo code window ---------- */}
        <g className="bw-float">
          <path d="M428,222 L452,212" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
          <circle cx="428" cy="222" r="3.5" fill={PEACH} />

          <rect x="450" y="88" width="190" height="138" rx="12" fill="rgba(10,10,10,0.82)" stroke={ORANGE} strokeWidth="1.8" />
          <path d="M450,100 a12,12 0 0 1 12,-12 h166 a12,12 0 0 1 12,12 v6 h-190 z" fill={ORANGE} fillOpacity="0.18" />
          <circle cx="465" cy="97" r="3" fill={RED} />
          <circle cx="477" cy="97" r="3" fill={ORANGE} />
          <circle cx="489" cy="97" r="3" fill={PEACH} />
          <text x="505" y="100.5" fontSize="10" fill={WHITE} opacity="0.7" fontFamily={mono}>
            lofi.ts
          </text>

          {lines.map(({ line, segs, active }, i) => {
            const y = 126 + i * 16;
            return (
              <g key={i}>
                <text x="458" y={y} fontSize="10" fill={WHITE} opacity="0.3" fontFamily={mono}>
                  {i + 1}
                </text>
                <text x={476 + line.indent * 13.2} y={y} fontSize="11" fontFamily={mono}>
                  {segs.map(([t, c], k): ReactNode => (
                    <tspan key={k} fill={c}>
                      {t}
                    </tspan>
                  ))}
                  {active && (
                    <tspan className="bw-caret" fill={ORANGE}>
                      ▌
                    </tspan>
                  )}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
