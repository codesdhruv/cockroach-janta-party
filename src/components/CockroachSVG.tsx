export default function CockroachSVG() {
  return (
    <svg
      viewBox="0 0 260 380"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      role="img"
      aria-label="Cockroach mascot — CJP party symbol. A stylised cockroach in olive-green with glowing green antennae and a party badge reading CJP."
    >
      <defs>
        <radialGradient id="cgBody" cx="35%" cy="22%" r="68%">
          <stop offset="0%"  stopColor="#8AAE28" />
          <stop offset="40%" stopColor="#3E6008" />
          <stop offset="100%" stopColor="#111900" />
        </radialGradient>
        <radialGradient id="cgHead" cx="38%" cy="28%" r="66%">
          <stop offset="0%"  stopColor="#7A9E20" />
          <stop offset="55%" stopColor="#304E06" />
          <stop offset="100%" stopColor="#0D1300" />
        </radialGradient>
        <radialGradient id="cgThorax" cx="36%" cy="25%" r="66%">
          <stop offset="0%"  stopColor="#728C1C" />
          <stop offset="50%" stopColor="#2A4204" />
          <stop offset="100%" stopColor="#0A1000" />
        </radialGradient>
        <radialGradient id="cgEye" cx="28%" cy="22%" r="72%">
          <stop offset="0%"  stopColor="#FF7070" />
          <stop offset="45%" stopColor="#CC0000" />
          <stop offset="100%" stopColor="#550000" />
        </radialGradient>
        <radialGradient id="cgShine" cx="28%" cy="18%" r="62%">
          <stop offset="0%"  stopColor="rgba(166,255,0,0.28)" />
          <stop offset="100%" stopColor="rgba(166,255,0,0)" />
        </radialGradient>
        <radialGradient id="cgEyeShine" cx="28%" cy="18%" r="62%">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.95)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <linearGradient id="cgLeg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"  stopColor="#608020" />
          <stop offset="100%" stopColor="#1C2808" />
        </linearGradient>
        <linearGradient id="cgAntenna" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%"  stopColor="#4A6010" />
          <stop offset="100%" stopColor="#A6FF00" />
        </linearGradient>
        <filter id="cgEyeGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="cgBodyGlow" x="-8%" y="-5%" width="116%" height="110%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="cgTipGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* ── ANTENNAE ─────────────────────────────── */}
      <path d="M 103 68 C 90 52 72 32 48 6"
        stroke="url(#cgAntenna)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 157 68 C 170 52 188 32 212 6"
        stroke="url(#cgAntenna)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="48"  cy="6"  r="5" fill="#A6FF00" filter="url(#cgTipGlow)" />
      <circle cx="212" cy="6"  r="5" fill="#A6FF00" filter="url(#cgTipGlow)" />
      <circle cx="48"  cy="6"  r="3" fill="#E8FFB0" />
      <circle cx="212" cy="6"  r="3" fill="#E8FFB0" />

      {/* ── LEGS LEFT ────────────────────────────── */}
      {/* Front-L */}
      <path d="M 80 132 Q 52 118 28 100 Q 16 92 10 84"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Mid-L */}
      <path d="M 76 174 Q 46 164 20 152 Q 8 146 4 138"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Rear-L */}
      <path d="M 80 222 Q 50 218 24 210 Q 12 206 6 198"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>

      {/* ── LEGS RIGHT ───────────────────────────── */}
      {/* Front-R */}
      <path d="M 180 132 Q 208 118 232 100 Q 244 92 250 84"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Mid-R */}
      <path d="M 184 174 Q 214 164 240 152 Q 252 146 256 138"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Rear-R */}
      <path d="M 180 222 Q 210 218 236 210 Q 248 206 254 198"
        stroke="url(#cgLeg)" strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>

      {/* ── ABDOMEN ──────────────────────────────── */}
      <ellipse cx="130" cy="228" rx="72" ry="118" fill="url(#cgBody)" filter="url(#cgBodyGlow)" />
      {/* Segments */}
      {[168,196,224,252,278,300].map((cy, i) => (
        <ellipse key={i} cx="130" cy={cy} rx={72 - i * 2} ry="9"
          fill="none" stroke="#283804" strokeWidth="1.4" opacity={0.7 - i * 0.1} />
      ))}
      {/* Keel */}
      <line x1="130" y1="152" x2="130" y2="340"
        stroke="#2A3A04" strokeWidth="1.2" opacity="0.45" />
      {/* Wing separation */}
      <path d="M 80 155 Q 85 220 82 310" stroke="#3A5008" strokeWidth="1" fill="none" opacity="0.3" />
      <path d="M 180 155 Q 175 220 178 310" stroke="#3A5008" strokeWidth="1" fill="none" opacity="0.3" />
      {/* Abdomen tip */}
      <ellipse cx="130" cy="342" rx="24" ry="10" fill="#111900" />

      {/* ── THORAX / PRONOTUM ────────────────────── */}
      <ellipse cx="130" cy="142" rx="60" ry="30" fill="url(#cgThorax)" />
      <ellipse cx="116" cy="136" rx="22" ry="12" fill="rgba(255,255,255,0.055)" />

      {/* ── HEAD ─────────────────────────────────── */}
      <ellipse cx="130" cy="92" rx="46" ry="40" fill="url(#cgHead)" />
      <ellipse cx="116" cy="82" rx="18" ry="11" fill="rgba(255,255,255,0.06)" />

      {/* Mandibles */}
      <path d="M 108 116 Q 96 124 90 132" stroke="#283604" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M 152 116 Q 164 124 170 132" stroke="#283604" strokeWidth="3.2" fill="none" strokeLinecap="round" />

      {/* ── EYES ─────────────────────────────────── */}
      {/* Left eye glow halo */}
      <circle cx="106" cy="82" r="22" fill="rgba(204,0,0,0.14)" />
      <circle cx="154" cy="82" r="22" fill="rgba(204,0,0,0.14)" />
      {/* Eye base */}
      <circle cx="106" cy="82" r="15" fill="url(#cgEye)" filter="url(#cgEyeGlow)" />
      <circle cx="154" cy="82" r="15" fill="url(#cgEye)" filter="url(#cgEyeGlow)" />
      {/* Pupil */}
      <circle cx="103" cy="79" r="7" fill="#AA0000" />
      <circle cx="151" cy="79" r="7" fill="#AA0000" />
      {/* Highlight */}
      <circle cx="100" cy="75" r="3.5" fill="rgba(255,255,255,0.92)" />
      <circle cx="148" cy="75" r="3.5" fill="rgba(255,255,255,0.92)" />
      <circle cx="108" cy="80" r="1.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="156" cy="80" r="1.5" fill="rgba(255,255,255,0.5)" />

      {/* ── BODY SHINE ───────────────────────────── */}
      <ellipse cx="112" cy="205" rx="30" ry="65" fill="url(#cgShine)" />

      {/* ── PARTY BADGE (accent) ─────────────────── */}
      <circle cx="186" cy="185" r="20" fill="rgba(166,255,0,0.08)"
        stroke="#A6FF00" strokeWidth="1.5" />
      <text x="186" y="182" textAnchor="middle"
        style={{ fontSize: '8px', fill: '#A6FF00', fontFamily: 'monospace', fontWeight: 'bold' }}>
        CJP
      </text>
      <text x="186" y="192" textAnchor="middle"
        style={{ fontSize: '5px', fill: '#A6FF00', fontFamily: 'monospace' }}>
        ★ SURVIVE ★
      </text>
    </svg>
  )
}
