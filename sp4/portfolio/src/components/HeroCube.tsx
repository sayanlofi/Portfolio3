"use client";

export default function HeroCube() {
  return (
    <div className="relative flex h-full w-full items-center justify-center select-none overflow-hidden">
      {/* Ambient radial backdrop glow matching your theme */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 52%, rgba(255, 92, 0, 0.28), rgba(10, 10, 10, 0.35) 50%, transparent 74%)",
        }}
      />

      <style>{`
        @keyframes lofiBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(-1.2deg); }
        }
        @keyframes typeLeft {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3.5px); }
        }
        @keyframes typeRight {
          0%, 100% { transform: translateY(-3px); }
          50% { transform: translateY(1px); }
        }
        @keyframes screenPulse {
          0%, 100% { opacity: 0.72; }
          50% { opacity: 1; }
        }
        @keyframes signalWave1 {
          0% { transform: scale(0.85); opacity: 0.85; }
          100% { transform: scale(1.45); opacity: 0; }
        }
        @keyframes signalWave2 {
          0% { transform: scale(0.85); opacity: 0.7; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes floatNote1 {
          0% { transform: translate(0px, 0px) rotate(-8deg) scale(0.7); opacity: 0; }
          25% { opacity: 0.95; }
          100% { transform: translate(-26px, -58px) rotate(14deg) scale(1.1); opacity: 0; }
        }
        @keyframes floatNote2 {
          0% { transform: translate(0px, 0px) rotate(6deg) scale(0.7); opacity: 0; }
          25% { opacity: 0.9; }
          100% { transform: translate(24px, -64px) rotate(-12deg) scale(1.05); opacity: 0; }
        }
        @keyframes steamRise {
          0% { transform: translateY(0px); opacity: 0; }
          40% { opacity: 0.65; }
          100% { transform: translateY(-18px); opacity: 0; }
        }
        @keyframes codeFloat {
          0%, 100% { transform: translateY(0px); opacity: 0.55; }
          50% { transform: translateY(-7px); opacity: 0.95; }
        }

        .anim-bob {
          transform-origin: 245px 250px;
          animation: lofiBob 2.6s ease-in-out infinite;
        }
        .anim-hand-l {
          animation: typeLeft 0.28s ease-in-out infinite;
        }
        .anim-hand-r {
          animation: typeRight 0.34s ease-in-out infinite;
        }
        .anim-screen {
          animation: screenPulse 2.2s ease-in-out infinite;
        }
        .anim-wave-1 {
          transform-origin: 232px 158px;
          animation: signalWave1 2.2s ease-out infinite;
        }
        .anim-wave-2 {
          transform-origin: 232px 158px;
          animation: signalWave2 2.2s ease-out 0.9s infinite;
        }
        .anim-note-1 {
          animation: floatNote1 3.2s ease-out infinite;
        }
        .anim-note-2 {
          animation: floatNote2 3.6s ease-out 1.4s infinite;
        }
        .anim-steam {
          animation: steamRise 2.8s ease-in-out infinite;
        }
        .anim-code {
          animation: codeFloat 3.4s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 500 420"
        className="relative z-10 h-auto w-full max-w-[470px] drop-shadow-[0_20px_45px_rgba(10,10,10,0.65)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Glow filters */}
          <filter id="neonOrange" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="screenBeam" x1="330" y1="240" x2="215" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB27A" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#FF5C00" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FF5C00" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hoodieGrad" x1="170" y1="190" x2="290" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#161616" />
            <stop offset="100%" stopColor="#080808" />
          </linearGradient>

          <linearGradient id="deskGrad" x1="70" y1="325" x2="430" y2="325" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0A0A0A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Subtle background tech ring */}
        <circle
          cx="255"
          cy="215"
          r="152"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="255"
          cy="215"
          r="122"
          stroke="#FFB27A"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Floating code badges */}
        <g className="anim-code" opacity="0.8">
          <text
            x="96"
            y="145"
            fill="#FFFFFF"
            fillOpacity="0.75"
            fontFamily="monospace"
            fontSize="14"
            fontWeight="bold"
          >
            {"</>"}
          </text>
          <text
            x="386"
            y="128"
            fill="#FFB27A"
            fillOpacity="0.85"
            fontFamily="monospace"
            fontSize="13"
            fontWeight="bold"
          >
            {"{ }"}
          </text>
          <circle cx="122" cy="215" r="2.5" fill="#FFFFFF" fillOpacity="0.6" />
          <circle cx="395" cy="195" r="3" fill="#FFB27A" fillOpacity="0.75" />
        </g>

        {/* Expanding headphone audio signal arcs */}
        <path
          className="anim-wave-1"
          d="M 196 135 A 45 45 0 0 1 268 135"
          stroke="#FFB27A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="anim-wave-2"
          d="M 184 122 A 60 60 0 0 1 280 122"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Floating music notes fading upward */}
        <g className="anim-note-1" filter="url(#neonOrange)">
          <path
            d="M198 132 V114 L210 110 V128"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="194" cy="133" r="4" fill="#FFB27A" />
          <circle cx="206" cy="129" r="4" fill="#FFB27A" />
        </g>

        <g className="anim-note-2" filter="url(#neonOrange)">
          <path
            d="M276 126 V108 L285 112"
            stroke="#FFB27A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="272" cy="127" r="4.2" fill="#FFFFFF" />
        </g>

        {/* Laptop light cone illuminating the boy */}
        <polygon
          className="anim-screen"
          points="336,225 316,320 205,235 225,135"
          fill="url(#screenBeam)"
        />

        {/* CHARACTER GROUP (Bobbing to the beat) */}
        <g className="anim-bob">
          {/* Hoodie Torso */}
          <path
            d="M150 325 C154 252, 182 218, 224 218 C258 218, 276 244, 286 290 L294 325 Z"
            fill="url(#hoodieGrad)"
            stroke="#FF5C00"
            strokeWidth="1.8"
          />
          {/* Hoodie collar & drawstring */}
          <path
            d="M210 219 Q232 238 252 224"
            stroke="#FFB27A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="234" y1="233" x2="238" y2="262" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="243" y1="231" x2="248" y2="256" stroke="#FF5C00" strokeWidth="1.6" strokeLinecap="round" />

          {/* Neck */}
          <path d="M218 192 L216 222 L242 222 L239 194 Z" fill="#141414" />

          {/* Head / Face Profile facing right toward laptop */}
          <path
            d="M206 150 C206 124, 232 114, 254 124 C269 131, 273 148, 272 162 L277 171 L270 176 C269 188, 261 196, 246 196 L220 195 C209 193, 206 174, 206 150 Z"
            fill="#121212"
            stroke="#FFB27A"
            strokeWidth="1.6"
          />

          {/* Stylish glowing glasses frame */}
          <path
            d="M255 153 L272 153"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            filter="url(#neonOrange)"
          />
          <rect
            x="257"
            y="148"
            width="13"
            height="9"
            rx="2.5"
            fill="#FF5C00"
            fillOpacity="0.28"
            stroke="#FFB27A"
            strokeWidth="1.4"
          />

          {/* Messy stylish anime/coder hair spikes */}
          <path
            d="M196 158 C192 135, 204 112, 228 106 C244 102, 264 106, 276 118 L266 121 C277 125, 283 134, 282 142 L268 136 C264 128, 252 124, 240 127 C226 130, 218 144, 217 166 L205 174 C199 170, 197 164, 196 158 Z"
            fill="#0A0A0A"
            stroke="#FF5C00"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Orange hair highlight streak */}
          <path
            d="M226 114 Q248 111 266 123"
            stroke="#FFB27A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Studio Over-Ear Headphones */}
          {/* Headband */}
          <path
            d="M214 146 C214 114, 244 108, 252 134"
            stroke="#FF5C00"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M216 144 C216 117, 242 112, 250 133"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Outer Earcup */}
          <rect
            x="217"
            y="143"
            width="24"
            height="32"
            rx="11"
            transform="rotate(-8 229 159)"
            fill="#0A0A0A"
            stroke="#FF5C00"
            strokeWidth="2.4"
          />
          {/* Glowing Audio Ring inside Earcup */}
          <circle
            cx="229"
            cy="159"
            r="6.5"
            fill="#FF5C00"
            fillOpacity="0.25"
            stroke="#FFB27A"
            strokeWidth="1.8"
            filter="url(#neonOrange)"
          />
          <circle cx="229" cy="159" r="2.2" fill="#FFFFFF" />
        </g>

        {/* Back Arm & Typing Hand */}
        <g className="anim-hand-r">
          <path
            d="M242 252 L286 296 L316 312"
            stroke="#0A0A0A"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M242 252 L286 296 L316 312"
            stroke="#FF5C00"
            strokeOpacity="0.6"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="318" cy="313" r="5" fill="#FFB27A" />
        </g>

        {/* Front Arm & Rapid Typing Hand */}
        <g className="anim-hand-l">
          <path
            d="M196 248 L224 304 L298 315"
            stroke="#0E0E0E"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M196 248 L224 304 L298 315"
            stroke="#FFB27A"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stylized typing hand */}
          <path
            d="M294 313 L308 313 L313 318 L295 318 Z"
            fill="#FFB27A"
          />
        </g>

        {/* LAPTOP */}
        {/* Laptop Base */}
        <rect
          x="276"
          y="318"
          width="88"
          height="7"
          rx="3.5"
          fill="#0A0A0A"
          stroke="#FFB27A"
          strokeWidth="1.5"
        />
        {/* Laptop Lid / Screen (Angled toward the boy) */}
        <path
          d="M358 318 L382 228 C383 224 380 221 376 221 L371 221 C368 221 366 223 365 226 L343 318 Z"
          fill="#0A0A0A"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        {/* Glowing inner screen edge */}
        <line
          x1="364"
          y1="228"
          x2="342"
          y2="314"
          stroke="#FFB27A"
          strokeWidth="2.6"
          strokeLinecap="round"
          filter="url(#neonOrange)"
        />
        {/* Minimalist Logo Dot on Laptop Lid */}
        <circle cx="364" cy="270" r="3.5" fill="#FF5C00" />
        <circle cx="364" cy="270" r="1.4" fill="#FFFFFF" />

        {/* COFFEE MUG ON DESK */}
        <g>
          {/* Steam */}
          <path
            className="anim-steam"
            d="M114 292 Q110 284 115 276"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="anim-steam"
            style={{ animationDelay: "1.1s" }}
            d="M122 292 Q126 284 121 276"
            stroke="#FFB27A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Mug Body */}
          <rect
            x="106"
            y="298"
            width="22"
            height="27"
            rx="4"
            fill="#0A0A0A"
            stroke="#FF5C00"
            strokeWidth="1.8"
          />
          {/* Mug Handle */}
          <path
            d="M106 304 H100 C98 304 97 306 97 308 V315 C97 317 98 319 100 319 H106"
            stroke="#FFB27A"
            strokeWidth="1.8"
          />
        </g>

        {/* DESK SURFACE */}
        <rect x="65" y="325" width="370" height="5" rx="2.5" fill="url(#deskGrad)" />
        <line
          x1="90"
          y1="325"
          x2="410"
          y2="325"
          stroke="#FFB27A"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
