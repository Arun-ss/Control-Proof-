"use client";

export default function MatchVisual() {
  return (
    <div className="relative w-full aspect-[560/380] max-w-xl mx-auto">
      <svg
        viewBox="0 0 560 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-label="Diagram: two organizations submit hashed fingerprints that meet at a matching hub, confirming corroboration without revealing identity"
      >
        <defs>
          <linearGradient id="beamA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="beamB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* connecting paths */}
        <path d="M120 96 C 200 96, 220 176, 292 190" stroke="#27272a" strokeWidth="1.5" />
        <path d="M120 284 C 200 284, 220 204, 292 190" stroke="#27272a" strokeWidth="1.5" />
        <path d="M328 190 L 448 190" stroke="#27272a" strokeWidth="1.5" />

        <path
          d="M120 96 C 200 96, 220 176, 292 190"
          stroke="url(#beamA)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="240"
          style={{ animation: "beam 2.6s linear infinite" }}
        />
        <path
          d="M120 284 C 200 284, 220 204, 292 190"
          stroke="url(#beamB)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="240"
          style={{ animation: "beam 2.6s linear infinite", animationDelay: "0.4s" }}
        />

        {/* hub glow */}
        <circle cx="310" cy="190" r="70" fill="url(#hubGlow)" />

        {/* Org A node */}
        <g style={{ animation: "float-slow 7s ease-in-out infinite" }}>
          <rect x="20" y="66" width="100" height="60" rx="10" fill="#0E0F12" stroke="#27272a" />
          <circle cx="42" cy="96" r="4" fill="#34d399" />
          <text x="56" y="90" fill="#e4e4e7" fontSize="11" className="font-sans" fontWeight="600">
            Org A
          </text>
          <text x="34" y="108" fill="#71717a" fontSize="9" className="font-mono">
            BLIND-8F72A9
          </text>
        </g>

        {/* Org B node */}
        <g style={{ animation: "float-slow 7s ease-in-out infinite", animationDelay: "1.2s" }}>
          <rect x="20" y="254" width="100" height="60" rx="10" fill="#0E0F12" stroke="#27272a" />
          <circle cx="42" cy="284" r="4" fill="#38bdf8" />
          <text x="56" y="278" fill="#e4e4e7" fontSize="11" className="font-sans" fontWeight="600">
            Org B
          </text>
          <text x="34" y="296" fill="#71717a" fontSize="9" className="font-mono">
            BLIND-8F72A9
          </text>
        </g>

        {/* Hub */}
        <g>
          <circle cx="310" cy="190" r="36" fill="#0E0F12" stroke="#34d399" strokeOpacity="0.4" />
          <circle cx="310" cy="190" r="36" fill="none" stroke="#34d399" strokeOpacity="0.5" style={{ animation: "pulse-ring 2.6s ease-out infinite" }} />
          <path d="M301 190l6 6 12-14" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Verification node */}
        <g>
          <rect x="448" y="160" width="92" height="60" rx="10" fill="#0E0F12" stroke="#27272a" />
          <text x="464" y="184" fill="#e4e4e7" fontSize="10.5" className="font-sans" fontWeight="600">
            Corroborated
          </text>
          <text x="464" y="200" fill="#34d399" fontSize="9" className="font-mono">
            no identity shared
          </text>
        </g>
      </svg>
    </div>
  );
}
