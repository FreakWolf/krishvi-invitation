import type { CSSProperties } from "react";

/** Shared gradients. Render once (in layout) and reference with url(#gold) etc. */
export function ArtDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d58a" />
          <stop offset=".5" stopColor="#c49a45" />
          <stop offset="1" stopColor="#8f6a22" />
        </linearGradient>
        <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f6a22" />
          <stop offset=".5" stopColor="#f0d58a" />
          <stop offset="1" stopColor="#8f6a22" />
        </linearGradient>
        <radialGradient id="halo" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f6d77a" stopOpacity=".75" />
          <stop offset="1" stopColor="#c49a45" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="flameG" cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#fff6c0" />
          <stop offset=".5" stopColor="#ffb52e" />
          <stop offset="1" stopColor="#e2561b" />
        </radialGradient>
      </defs>
    </svg>
  );
}

type P = { className?: string; style?: CSSProperties };

/* ---------- flowers ---------- */
const Marigold = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 10 }).map((_, i) => (
      <ellipse key={i} cx="0" cy={-r * 0.55} rx={r * 0.32} ry={r * 0.55} fill={i % 2 ? "#f29a1f" : "#f7b32b"} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={r * 0.3} fill="#d9740f" />
  </g>
);
const Rose = ({ x, y, r = 8 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#a8324a" />
    <circle r={r * 0.68} fill="#c3405c" />
    <path d={`M${-r * 0.4} 0 a${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.8} 0 a${r * 0.2} ${r * 0.2} 0 1 1 ${-r * 0.4} 0`} fill="none" stroke="#7d2036" strokeWidth="1.2" />
  </g>
);
const Leaf = ({ x, y, rot }: { x: number; y: number; rot: number }) => (
  <ellipse cx={x} cy={y} rx="3.5" ry="8" fill="#34513b" transform={`rotate(${rot} ${x} ${y})`} />
);

/** Drooping garland of marigolds and roses. */
export function Garland({ className, count = 14 }: P & { count?: number }) {
  const W = 400, H = 70;
  const items = Array.from({ length: count }).map((_, i) => {
    const t = i / (count - 1);
    return { x: 12 + t * (W - 24), y: 14 + Math.sin(t * Math.PI) * 34, i };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <path d={`M0 12 Q${W / 2} 90 ${W} 12`} fill="none" stroke="#34513b" strokeWidth="2" />
      {items.map(({ x, y, i }) => (
        <g key={i}>
          <Leaf x={x - 6} y={y + 7} rot={-40} />
          <Leaf x={x + 6} y={y + 7} rot={40} />
        </g>
      ))}
      {items.map(({ x, y, i }) => (i % 3 === 1 ? <Rose key={i} x={x} y={y} /> : <Marigold key={i} x={x} y={y} />))}
    </svg>
  );
}

/** A single hanging string of flowers (toran strand). */
export function FlowerStrand({ className, length = 6 }: P & { length?: number }) {
  return (
    <svg viewBox={`0 0 24 ${length * 20 + 10}`} className={className} aria-hidden="true">
      <line x1="12" y1="0" x2="12" y2={length * 20} stroke="#34513b" strokeWidth="1.5" />
      {Array.from({ length }).map((_, i) => (i % 2 ? <Rose key={i} x={12} y={14 + i * 20} r={7} /> : <Marigold key={i} x={12} y={14 + i * 20} r={9} />))}
    </svg>
  );
}

/* ---------- mandala ---------- */
export function Mandala({ className, style }: P) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" fill="none" stroke="#c49a45" strokeWidth="1">
      <circle r="96" strokeDasharray="2 4" />
      <circle r="88" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={`a${i}`} d="M0 -88 Q10 -70 0 -52 Q-10 -70 0 -88" transform={`rotate(${i * 22.5})`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={`b${i}`} d="M0 -50 Q14 -36 0 -18 Q-14 -36 0 -50" transform={`rotate(${i * 30})`} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`c${i}`} cx="0" cy="-66" r="3" transform={`rotate(${i * 45 + 22.5})`} />
      ))}
      <circle r="16" />
      <circle r="6" fill="#c49a45" />
    </svg>
  );
}

/* ---------- diya ---------- */
export function Diya({ className, lit = true }: P & { lit?: boolean }) {
  return (
    <svg viewBox="0 0 60 56" className={className} aria-hidden="true">
      {lit && <circle cx="30" cy="20" r="20" fill="url(#halo)" className="glow" />}
      {lit && (
        <g className="flame">
          <path d="M30 4 C22 14 24 24 30 26 C36 24 38 14 30 4Z" fill="url(#flameG)" />
          <path d="M30 14 C27 18 28 23 30 24 C32 23 33 18 30 14Z" fill="#fff6c0" />
        </g>
      )}
      <path d="M4 30 Q30 34 56 30 Q54 50 30 52 Q6 50 4 30Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1" />
      <path d="M12 36 Q30 40 48 36" fill="none" stroke="#f0d58a" strokeWidth="1.2" />
      <path d="M2 28 Q8 24 16 29" fill="none" stroke="#8f6a22" strokeWidth="1.4" />
      <rect x="22" y="50" width="16" height="4" rx="2" fill="#8f6a22" />
    </svg>
  );
}

/* ---------- hanging bell ---------- */
export function Bell({ className, delay = 0 }: P & { delay?: number }) {
  return (
    <svg viewBox="0 0 40 90" className={className} aria-hidden="true" style={{ transformOrigin: "50% 0" }}>
      <g className="sway" style={{ animationDelay: `${delay}s` }}>
        <line x1="20" y1="0" x2="20" y2="30" stroke="#8f6a22" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx="20" cy="31" r="4" fill="url(#gold)" />
        <path d="M6 70 Q8 40 20 36 Q32 40 34 70 Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1" />
        <path d="M4 70 H36 Q36 76 32 76 H8 Q4 76 4 70Z" fill="#8f6a22" />
        <path d="M12 66 Q13 48 20 44" fill="none" stroke="#f6e3a6" strokeWidth="1.5" opacity=".8" />
        <circle cx="20" cy="82" r="4.5" fill="url(#gold)" stroke="#8f6a22" strokeWidth=".8" />
      </g>
    </svg>
  );
}

/* ---------- Ganesha ---------- */
export function Ganesha({ className }: P) {
  const skin = "#e3ad43", edge = "#8f6a22";
  return (
    <svg viewBox="0 0 200 230" className={className} role="img" aria-label="भगवान गणेश">
      <circle cx="100" cy="98" r="92" fill="url(#halo)" />
      <circle cx="100" cy="98" r="84" fill="none" stroke="#c49a45" strokeWidth="1.5" strokeDasharray="1 4" strokeLinecap="round" />
      <circle cx="100" cy="98" r="74" fill="none" stroke="#c49a45" strokeWidth=".8" opacity=".7" />
      {/* body */}
      <path d="M40 228 C42 178 68 156 100 156 C132 156 158 178 160 228Z" fill="#762c2c" stroke={edge} strokeWidth="1.5" />
      <path d="M62 170 Q100 205 138 170" fill="none" stroke="#f0d58a" strokeWidth="3" />
      <path d="M70 176 Q100 206 130 176" fill="none" stroke="#c49a45" strokeWidth="1.5" strokeDasharray="2 3" />
      <circle cx="100" cy="194" r="6" fill="#a8324a" stroke="#f0d58a" strokeWidth="1.5" />
      {/* ears */}
      <path d="M62 66 C14 52 6 112 34 136 C50 148 66 130 66 108Z" fill={skin} stroke={edge} strokeWidth="1.5" />
      <path d="M58 78 C28 70 22 108 40 124 C50 130 58 120 58 106Z" fill="#c0614a" opacity=".85" />
      <path d="M138 66 C186 52 194 112 166 136 C150 148 134 130 134 108Z" fill={skin} stroke={edge} strokeWidth="1.5" />
      <path d="M142 78 C172 70 178 108 160 124 C150 130 142 120 142 106Z" fill="#c0614a" opacity=".85" />
      {/* head */}
      <ellipse cx="100" cy="98" rx="44" ry="48" fill={skin} stroke={edge} strokeWidth="1.5" />
      {/* crown */}
      <path d="M64 70 L70 40 L84 54 L100 20 L116 54 L130 40 L136 70 Q100 56 64 70Z" fill="url(#gold)" stroke={edge} strokeWidth="1.5" />
      <circle cx="100" cy="42" r="5" fill="#a8324a" stroke="#f0d58a" strokeWidth="1" />
      <circle cx="78" cy="58" r="2.6" fill="#34513b" />
      <circle cx="122" cy="58" r="2.6" fill="#34513b" />
      <circle cx="100" cy="16" r="3.5" fill="#f0d58a" />
      {/* tilak */}
      <path d="M92 66 Q100 82 108 66" fill="none" stroke="#762c2c" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M100 66 V80" stroke="#c0392b" strokeWidth="2.4" strokeLinecap="round" />
      {/* eyes */}
      <path d="M78 90 Q86 83 94 90 Q86 95 78 90Z" fill="#fff8eb" stroke="#3d1414" strokeWidth="1" />
      <path d="M106 90 Q114 83 122 90 Q114 95 106 90Z" fill="#fff8eb" stroke="#3d1414" strokeWidth="1" />
      <circle cx="86" cy="89.5" r="2.6" fill="#3d1414" />
      <circle cx="114" cy="89.5" r="2.6" fill="#3d1414" />
      <path d="M76 83 Q86 77 96 83 M104 83 Q114 77 124 83" fill="none" stroke="#3d1414" strokeWidth="1.5" strokeLinecap="round" />
      {/* tusk */}
      <path d="M82 124 Q70 136 74 156 Q82 148 88 132Z" fill="#fff8eb" stroke="#bfae8a" strokeWidth="1" />
      {/* trunk */}
      <path d="M100 94 C92 122 90 148 112 160 C128 168 140 150 128 142" fill="none" stroke={edge} strokeWidth="20" strokeLinecap="round" />
      <path d="M100 94 C92 122 90 148 112 160 C128 168 140 150 128 142" fill="none" stroke={skin} strokeWidth="16.5" strokeLinecap="round" />
      <path d="M96 106 C92 128 94 144 108 152" fill="none" stroke="#f3cf7e" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <path d="M95 110 H105 M93 124 H103 M95 138 H105" stroke={edge} strokeWidth="1" opacity=".6" />
      {/* modak */}
      <path d="M132 134 Q148 126 152 140 Q150 150 138 150 Q128 148 132 134Z" fill="#fff0c4" stroke={edge} strokeWidth="1" transform="translate(6 20)" />
    </svg>
  );
}

/* ---------- temple arch (decorative frame) ---------- */
export function TempleArch({ className }: P) {
  const dots = Array.from({ length: 21 }).map((_, i) => {
    const a = Math.PI + (i / 20) * Math.PI;
    return { x: 200 + Math.cos(a) * 178, y: 236 + Math.sin(a) * 196 };
  });
  return (
    <svg viewBox="0 0 400 700" className={className} preserveAspectRatio="none" aria-hidden="true">
      {/* pillars */}
      {[0, 372].map((x) => (
        <g key={x}>
          <rect x={x} y="200" width="28" height="500" fill="url(#goldH)" />
          <rect x={x - 3} y="196" width="34" height="14" rx="3" fill="#8f6a22" />
          <rect x={x - 3} y="676" width="34" height="24" rx="3" fill="#8f6a22" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${x + 4} ${240 + i * 48} L${x + 14} ${224 + i * 48} L${x + 24} ${240 + i * 48}`} fill="none" stroke="#762c2c" strokeWidth="1.4" opacity=".7" />
          ))}
        </g>
      ))}
      {/* arch */}
      <path d="M14 236 A186 200 0 0 1 386 236" fill="none" stroke="url(#gold)" strokeWidth="18" />
      <path d="M32 236 A168 182 0 0 1 368 236" fill="none" stroke="#762c2c" strokeWidth="3" />
      <path d="M40 236 A160 174 0 0 1 360 236" fill="none" stroke="#c49a45" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="3.4" fill="#f0d58a" stroke="#8f6a22" strokeWidth=".8" />
      ))}
      {/* finial */}
      <path d="M200 36 L190 18 Q200 -4 210 18Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1" />
      <circle cx="200" cy="44" r="7" fill="#a8324a" stroke="#f0d58a" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- cradle ---------- */
export function Cradle({ className }: P) {
  return (
    <svg viewBox="0 0 280 230" className={className} role="img" aria-label="सुनहरा पालना">
      <ellipse cx="140" cy="214" rx="104" ry="9" fill="#762c2c" opacity=".14" />
      {/* frame */}
      <path d="M52 30 L28 210 M228 30 L252 210" stroke="url(#gold)" strokeWidth="9" strokeLinecap="round" />
      <path d="M34 160 H246" stroke="#8f6a22" strokeWidth="3" opacity=".5" />
      <rect x="40" y="22" width="200" height="12" rx="6" fill="url(#goldH)" stroke="#8f6a22" />
      <circle cx="40" cy="28" r="9" fill="url(#gold)" stroke="#8f6a22" />
      <circle cx="240" cy="28" r="9" fill="url(#gold)" stroke="#8f6a22" />
      <path d="M40 17 L40 6 M240 17 L240 6" stroke="#8f6a22" strokeWidth="3" />
      <circle cx="40" cy="5" r="4" fill="#a8324a" />
      <circle cx="240" cy="5" r="4" fill="#a8324a" />
      {/* hanging canopy drapes */}
      <path d="M44 34 Q80 90 100 34 Q120 90 140 34 Q160 90 180 34 Q200 90 236 34Z" fill="#762c2c" opacity=".92" />
      <path d="M44 34 Q80 90 100 34 Q120 90 140 34 Q160 90 180 34 Q200 90 236 34" fill="none" stroke="#f0d58a" strokeWidth="2" />
      {/* ropes */}
      <path d="M92 36 L72 120 M188 36 L208 120" stroke="#c49a45" strokeWidth="2.4" strokeDasharray="4 2" />
      {/* bed */}
      <path d="M48 112 H232 Q226 178 140 184 Q54 178 48 112Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="2" />
      <path d="M56 120 H224 Q218 168 140 174 Q62 168 56 120Z" fill="#f6ebd8" stroke="#c49a45" strokeWidth="1.5" />
      <path d="M56 138 Q140 160 224 138 L222 152 Q140 176 58 152Z" fill="#762c2c" opacity=".9" />
      <path d="M64 146 Q140 168 216 146" fill="none" stroke="#f0d58a" strokeWidth="1.5" strokeDasharray="3 3" />
      <ellipse cx="86" cy="118" rx="28" ry="12" fill="#fff8eb" stroke="#c49a45" strokeWidth="1.5" />
      <path d="M48 112 H232" stroke="#8f6a22" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={64 + i * 19} cy="112" r="3" fill="#f0d58a" stroke="#8f6a22" strokeWidth=".8" />
      ))}
      {/* swing toys */}
      <g className="sway" style={{ transformOrigin: "140px 34px" }}>
        <line x1="140" y1="34" x2="140" y2="76" stroke="#c49a45" strokeWidth="1.5" />
        <circle cx="140" cy="84" r="8" fill="#a8324a" stroke="#f0d58a" strokeWidth="1.5" />
      </g>
      <path d="M124 100 l4 -7 l4 7 l-8 -4.5 h8Z" fill="#f0d58a" opacity="0" />
    </svg>
  );
}

/* ---------- timeline icons ---------- */
export function KalashIcon({ className }: P) {
  return (
    <svg viewBox="0 0 90 80" className={className} aria-hidden="true">
      {/* kalash */}
      <g transform="translate(4 0)">
        <ellipse cx="30" cy="22" rx="11" ry="9" fill="#8a5a2b" stroke="#5a3a1a" />
        <path d="M30 4 C22 14 22 18 30 20 C38 18 38 14 30 4Z" fill="#34513b" opacity=".0" />
        {[-26, -10, 10, 26].map((r, i) => (
          <path key={i} d="M30 20 Q30 4 38 0 Q40 12 30 20Z" fill="#34513b" transform={`rotate(${r} 30 20)`} />
        ))}
        <path d="M20 26 H40 L38 32 H22Z" fill="url(#gold)" stroke="#8f6a22" />
        <path d="M22 32 C6 40 6 64 18 70 H42 C54 64 54 40 38 32Z" fill="url(#gold)" stroke="#8f6a22" />
        <path d="M12 46 Q30 54 48 46" fill="none" stroke="#762c2c" strokeWidth="2" />
        <path d="M30 54 l-3 5 l3 5 l3 -5Z" fill="#762c2c" />
        <rect x="16" y="70" width="28" height="5" rx="2" fill="#8f6a22" />
      </g>
      <g transform="translate(52 22) scale(.55)">
        <Diya />
      </g>
    </svg>
  );
}
export function HarmoniumIcon({ className }: P) {
  return (
    <svg viewBox="0 0 90 80" className={className} aria-hidden="true">
      <g className="glow" fill="#762c2c">
        <path d="M66 14 v-10 l8 -2 v10" fill="none" stroke="#762c2c" strokeWidth="2" />
        <circle cx="64" cy="15" r="3" />
        <circle cx="72" cy="13" r="3" />
        <path d="M18 18 v-10 l7 -2 v9" fill="none" stroke="#762c2c" strokeWidth="2" />
        <circle cx="16" cy="19" r="2.6" />
        <circle cx="23" cy="17" r="2.6" />
      </g>
      <rect x="8" y="30" width="74" height="34" rx="4" fill="#8a5a2b" stroke="#5a3a1a" strokeWidth="1.5" />
      <rect x="12" y="34" width="66" height="8" rx="2" fill="#5a3a1a" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={16 + i * 10} y="35" width="6" height="5" fill="#c49a45" />)}
      <rect x="10" y="44" width="70" height="16" fill="#fff8eb" stroke="#5a3a1a" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={10 + (i + 1) * 7} y1="44" x2={10 + (i + 1) * 7} y2="60" stroke="#8f6a22" strokeWidth=".8" />)}
      {[1, 2, 4, 5, 7].map((i) => <rect key={i} x={10 + i * 7 - 2} y="44" width="4" height="9" fill="#2b1a1a" />)}
      <path d="M8 64 L2 72 H88 L82 64Z" fill="#762c2c" stroke="#5a3a1a" />
    </svg>
  );
}
export function ThaliIcon({ className }: P) {
  return (
    <svg viewBox="0 0 90 80" className={className} aria-hidden="true">
      <ellipse cx="45" cy="64" rx="36" ry="7" fill="#762c2c" opacity=".15" />
      <ellipse cx="45" cy="42" rx="40" ry="26" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1.5" />
      <ellipse cx="45" cy="42" rx="33" ry="20" fill="#fff8eb" stroke="#8f6a22" />
      {[[26, 36, "#a8324a"], [45, 30, "#d9740f"], [64, 36, "#34513b"], [30, 52, "#f7b32b"]].map(([x, y, c], i) => (
        <g key={i}>
          <ellipse cx={x as number} cy={y as number} rx="8" ry="5" fill="url(#gold)" stroke="#8f6a22" />
          <ellipse cx={x as number} cy={(y as number) - 1} rx="6" ry="3.2" fill={c as string} />
        </g>
      ))}
      <ellipse cx="58" cy="52" rx="10" ry="5.5" fill="#e8c27a" stroke="#b48a3c" />
      <ellipse cx="46" cy="53" rx="6" ry="3.5" fill="#fff" stroke="#d9c9a6" />
      <circle cx="40" cy="44" r="3.2" fill="#f2a31b" stroke="#c97f0a" />
    </svg>
  );
}
export function LocationArt({ className }: P) {
  return (
    <svg viewBox="0 0 160 150" className={className} aria-hidden="true">
      <ellipse cx="80" cy="132" rx="56" ry="9" fill="#762c2c" opacity=".14" />
      <ellipse cx="80" cy="132" rx="40" ry="6" fill="none" stroke="#c49a45" className="glow" />
      <ellipse cx="80" cy="132" rx="56" ry="9" fill="none" stroke="#c49a45" strokeDasharray="2 4" />
      {/* temple */}
      <path d="M30 128 V82 H130 V128Z" fill="#f6ebd8" stroke="#8f6a22" strokeWidth="1.5" />
      <path d="M24 82 L80 44 L136 82Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1.5" />
      <path d="M52 44 H108 L80 22Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth="1.5" opacity="0" />
      <path d="M70 128 V100 Q80 88 90 100 V128Z" fill="#762c2c" stroke="#8f6a22" />
      {[44, 116].map((x) => <rect key={x} x={x - 6} y="92" width="12" height="36" fill="#e8d4a8" stroke="#8f6a22" />)}
      <circle cx="80" cy="62" r="6" fill="#762c2c" stroke="#f0d58a" />
      {/* pin */}
      <g transform="translate(80 4)">
        <path d="M0 40 C-16 22 -18 10 -18 2 A18 18 0 0 1 18 2 C18 10 16 22 0 40Z" fill="#762c2c" stroke="#f0d58a" strokeWidth="2" />
        <circle cx="0" cy="2" r="7" fill="#fff8eb" />
      </g>
    </svg>
  );
}

export function Divider({ className }: P) {
  return (
    <svg viewBox="0 0 240 20" className={className} aria-hidden="true">
      <line x1="0" y1="10" x2="96" y2="10" stroke="#c49a45" strokeWidth="1" />
      <line x1="144" y1="10" x2="240" y2="10" stroke="#c49a45" strokeWidth="1" />
      <path d="M120 2 L128 10 L120 18 L112 10Z" fill="url(#gold)" stroke="#8f6a22" strokeWidth=".8" />
      <circle cx="102" cy="10" r="2.5" fill="#c49a45" />
      <circle cx="138" cy="10" r="2.5" fill="#c49a45" />
    </svg>
  );
}
