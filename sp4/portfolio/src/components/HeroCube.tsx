"use client";

export default function HeroCube() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6 lg:p-10">
      {/* Subtle outer glow (optional, behind the card) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,92,0,0.15), transparent 60%)",
        }}
      />

      <style>{`
        /* --- ANIMATIONS --- */
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes handType {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes waveExpand {
          0% { transform: scale(0.9); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes noteRise {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-30px) scale(1); opacity: 0; }
        }
        @keyframes codePulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }

        /* --- CLASSES --- */
        .anim-float { animation: subtleFloat 4s ease-in-out infinite; }
        .anim-type { animation: handType 0.3s ease-in-out infinite; }
        .anim-wave-1 { animation: waveExpand 2.5s ease-out infinite; }
        .anim-wave-2 { animation: waveExpand 2.5s ease-out 0.8s infinite; }
        .anim-note-1 { animation: noteRise 3s ease-in-out infinite; }
        .anim-note-2 { animation: noteRise 3s ease-in-out 1.5s infinite; }
        .anim-code { animation: codePulse 3s ease-in-out infinite; }
      `}</style>

      {/* --- THE DARK UI CARD (Replaces the orange background for this component) --- */}
      <div
        className="relative aspect-[1/1] w-full max-w-[450px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0A0A0A] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
        style={{
          boxShadow:
            "0 10px 30px -10px rgba(0,0,0,0.6), inset 0 1px 0 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Card Grain Overlay for depth */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "url(https://www.transparenttextures.com/patterns/diagmonds-light.png)",
          }}
        />

        {/* --- ILLUSTRATION SVG --- */}
        <svg
          viewBox="0 0 400 400"
          className="relative z-10 h-full w-full p-4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Soft Glow Filter */}
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Screen Light Gradient */}
            <linearGradient
              id="screenLight"
              x1="190"
              y1="190"
              x2="320"
              y2="320"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFB27A" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FF5C00" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* --- BACKGROUND ELEMENTS --- */}
          {/* Drifting Code Symbols */}
          <g className="anim-code" fill="#FFFFFF" fillOpacity="0.3" fontFamil="monospace" fontSize="12">
            <text x="40" y="60">&lt;div&gt;</text>
            <text x="320" y="80">{"{...}"}</text>
            <text x="30" y="360">async</text>
            <text x="340" y="330">() =&gt;</text>
          </g>

          {/* Music Signal Waves (Subtle) */}
          <circle
            className="anim-wave-1"
            cx="85"
            cy="130"
            r="45"
            stroke="#FFB27A"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
          <circle
            className="anim-wave-2"
            cx="85"
            cy="130"
            r="65"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.3"
          />

          {/* Floating Notes */}
          <g className="anim-note-1" filter="url(#softGlow)">
            <path
              d="M60 110 L60 90 L72 85 L72 105 Z"
              fill="#FFB27A"
              stroke="#FF5C00"
              strokeWidth="1"
            />
            <circle cx="64" cy="104" r="3" fill="#FFFFFF" />
            <circle cx="76" cy="99" r="3" fill="#FFFFFF" />
          </g>
          <g className="anim-note-2" filter="url(#softGlow)">
            <path
              d="M105 95 L105 78 L115 74 L115 91 Z"
              fill="#FFFFFF"
              stroke="#FFB27A"
              strokeWidth="1"
            />
            <circle cx="109" cy="90" r="2.8" fill="#FFB27A" />
          </g>

          {/* --- THE CHARACTER --- */}
          <g className="anim-float" transform="translate(0, 10)">
            {/* Hoodie Body (Deep Charcoal) */}
            <path
              d="M110 340 C110 300, 130 260, 180 245 C215 235, 245 235, 280 245 C330 260, 350 300, 350 340 L110 340 Z"
              fill="#141414"
              stroke="#FF5C00"
              strokeWidth="1.5"
            />

            {/* Head & Neck (Profile) */}
            <path
              d="M170 250 C170 220, 190 180, 230 180 C260 180, 280 200, 280 230 L280 250 Z"
              fill="#1A1A1A"
              stroke="#FFB27A"
              strokeWidth="1.5"
            />

            {/* Hair (Styled Spikes) */}
            <path
              d="M175 210 C175 180, 190 160, 215 158 C230 156, 250 165, 260 175 C270 165, 285 158, 300 162 C320 168, 315 200, 305 210 C315 215, 310 235, 290 235 L185 235 C170 235, 175 215, 175 210 Z"
              fill="#080808"
              stroke="#FF5C00"
              strokeWidth="1"
            />
            {/* Hair Highlight */}
            <path
              d="M200 168 C210 165, 230 165, 240 172"
              stroke="#FFB27A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Headphones */}
            {/* Band */}
            <path
              d="M188 200 C188 170, 210 155, 240 155 C270 155, 292 170, 292 200"
              stroke="#FF5C00"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M188 200 C188 170, 210 155, 240 155 C270 155, 292 170, 292 200"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.6"
            />
            {/* Earcup */}
            <rect
              x="178"
              y="195"
              width="26"
              height="36"
              rx="8"
              fill="#0A0A0A"
              stroke="#FFB27A"
              strokeWidth="2"
            />
            {/* Earcup Detail */}
            <circle
              cx="191"
              cy="213"
              r="5"
              fill="#FF5C00"
              filter="url(#softGlow)"
            />
            <circle cx="191" cy="213" r="2" fill="#FFFFFF" />

            {/* Glasses (Minimalist) */}
            <path
              d="M250 205 L280 205"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeOpacity="0.8"
            />
            <rect
              x="255"
              y="200"
              width="10"
              height="8"
              rx="2"
              fill="#FF5C00"
              fillOpacity="0.2"
              stroke="#FFB27A"
              strokeWidth="0.5"
            />

            {/* Arm & Typing Hand (Right) */}
            <g className="anim-type" style={{ animationDelay: "0.1s" }}>
              <path
                d="M230 270 L285 295 L305 315"
                stroke="#FFB27A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeOpacity="0.9"
              />
              <path
                d="M230 270 L285 295 L305 315"
                stroke="#FF5C00"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Hand Detail */}
              <path d="M300 310 L315 320 L310 325 L295 315 Z" fill="#FFB27A" />
            </g>

            {/* Arm & Typing Hand (Left) */}
            <g className="anim-type" style={{ animationDelay: "0.2s" }}>
              <path
                d="M190 260 L230 288 L260 305"
                stroke="#FFB27A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
              <path
                d="M190 260 L230 288 L260 305"
                stroke="#FF5C00"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Hand Detail */}
              <path d="M255 300 L270 310 L265 315 L250 305 Z" fill="#FFB27A" />
            </g>
          </g>

          {/* --- LAPTOP & DESK --- */}
          {/* Screen Light Cone */}
          <polygon
            points="260,310 350,200 370,220 285,325"
            fill="url(#screenLight)"
          />

          {/* Laptop Base */}
          <rect
            x="240"
            y="325"
            width="100"
            height="8"
            rx="4"
            fill="#1A1A1A"
            stroke="#FFB27A"
            strokeWidth="1.5"
          />
          {/* Laptop Lid */}
          <path
            d="M335 325 L360 210 C361 205, 358 202, 353 202 L345 202 C340 202, 337 205, 336 210 L312 325 Z"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          {/* Screen Display (Glowing line) */}
          <line
            x1="352"
            y1="212"
            x2="338"
            y2="320"
            stroke="#FFB27A"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#softGlow)"
          />

          {/* Desk Surface Line */}
          <line
            x1="50"
            y1="350"
            x2="350"
            y2="350"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeOpacity="0.1"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
