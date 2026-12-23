import React from 'react';

/** Flat illustrations of the seven activities (viewBox 300×130), drawn on a coloured background by the card */

const Sparkles: React.FC<{ color?: string }> = ({ color = '#fff' }) => (
  <g fill={color} opacity="0.85">
    <path d="M40 40v10M35 45h10" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M258 30v12M252 36h12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="52" cy="92" r="2" />
    <circle cx="268" cy="96" r="2.5" fill="#ffd27a" />
    <circle cx="232" cy="18" r="1.8" />
  </g>
);
const Shadow: React.FC<{ cx?: number; cy?: number; rx?: number }> = ({ cx = 150, cy = 112, rx = 52 }) => <ellipse cx={cx} cy={cy} rx={rx} ry="7" fill="#000" opacity="0.22" />;

export const LegoArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow />
    {/* head */}
    <rect x="128" y="22" width="44" height="30" rx="6" fill="#fff" />
    <circle cx="140" cy="37" r="7" fill="#222" />
    <circle cx="160" cy="37" r="7" fill="#222" />
    <circle cx="140" cy="37" r="3" fill="#fff" />
    <circle cx="160" cy="37" r="3" fill="#fff" />
    <rect x="130" y="16" width="40" height="8" rx="2" fill="#f5b11a" />
    {/* body: yellow brick with studs */}
    <rect x="108" y="52" width="84" height="40" rx="5" fill="#f5b11a" />
    <rect x="100" y="66" width="100" height="14" rx="3" fill="#e39a0b" />
    {[116, 130, 144, 158, 172].map((x) => (
      <rect key={x} x={x} y="48" width="8" height="5" rx="2" fill="#f5b11a" />
    ))}
    {/* wheels */}
    {[122, 178].map((x) => (
      <g key={x}>
        <circle cx={x} cy="96" r="16" fill="#1c1c1c" />
        <circle cx={x} cy="96" r="8" fill="#f5b11a" />
        <circle cx={x} cy="96" r="3" fill="#1c1c1c" />
      </g>
    ))}
  </g>
);

export const ArduinoArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow rx={70} />
    <g transform="rotate(-10 150 66)">
      <rect x="82" y="32" width="136" height="68" rx="7" fill="#17a2a6" />
      <rect x="82" y="32" width="136" height="68" rx="7" fill="none" stroke="#0d7f83" strokeWidth="2" />
      <rect x="86" y="45" width="26" height="22" rx="2" fill="#e8eef0" />
      <rect x="90" y="72" width="18" height="18" rx="2" fill="#b7c0c4" />
      <rect x="140" y="52" width="48" height="16" rx="2" fill="#1c1f26" />
      <rect x="124" y="74" width="40" height="8" rx="2" fill="#1c1f26" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={106 + i * 8} y="35" width="5" height="5" fill="#0b0b0b" />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={106 + i * 8} y="92" width="5" height="5" fill="#0b0b0b" />
      ))}
      <circle cx="198" cy="76" r="2.5" fill="#ffd27a" />
      <circle cx="206" cy="76" r="2.5" fill="#ff6b81" />
      <circle cx="190" cy="76" r="2.5" fill="#7bd88f" />
    </g>
  </g>
);

export const ElectronicsArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow rx={62} />
    {/* LED */}
    <path d="M138 52a12 12 0 0 1 24 0v14h-24z" fill="#ef3340" />
    <rect x="134" y="64" width="32" height="6" rx="2" fill="#c3222d" />
    <path d="M144 40a6 6 0 0 1 4-4" stroke="#ff9aa2" strokeWidth="2" strokeLinecap="round" fill="none" />
    {/* breadboard */}
    <rect x="96" y="70" width="108" height="34" rx="4" fill="#f4f1ec" />
    <rect x="96" y="85" width="108" height="3" fill="#d8d2c8" />
    {Array.from({ length: 16 }, (_, i) => (
      <g key={i}>
        <circle cx={104 + i * 6.3} cy="77" r="1.5" fill="#5d5a55" />
        <circle cx={104 + i * 6.3} cy="82" r="1.5" fill="#5d5a55" />
        <circle cx={104 + i * 6.3} cy="92" r="1.5" fill="#5d5a55" />
        <circle cx={104 + i * 6.3} cy="97" r="1.5" fill="#5d5a55" />
      </g>
    ))}
    {/* resistor */}
    <rect x="112" y="48" width="9" height="24" rx="3" fill="#e6c79b" />
    <rect x="112" y="55" width="9" height="3" fill="#8a4b19" />
    <rect x="112" y="61" width="9" height="3" fill="#c3222d" />
  </g>
);

export const Design3dArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow rx={46} />
    <path d="M150 20 205 48v38l-55 24-55-24V48z" fill="none" stroke="#e1d6ff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
    <path d="M150 30 196 52 150 74 104 52z" fill="#d9ccff" />
    <path d="M104 52 150 74v34L104 86z" fill="#7a5bd0" />
    <path d="M196 52 150 74v34l46-22z" fill="#5a3fb0" />
    <ellipse cx="150" cy="51" rx="15" ry="7.5" fill="#6d4fc4" />
    <path d="M70 48v26M66 52l4-6 4 6M66 70l4 6 4-6" stroke="#e1d6ff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </g>
);

export const TrophyArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow rx={44} />
    <path d="M118 24h64v26c0 18-14 32-32 32s-32-14-32-32z" fill="#f6b21b" />
    <path d="M118 30h-14c-4 20 4 32 20 34M182 30h14c4 20-4 32-20 34" fill="none" stroke="#f6b21b" strokeWidth="6" strokeLinecap="round" />
    <rect x="144" y="82" width="12" height="16" fill="#f6b21b" />
    <rect x="126" y="98" width="48" height="12" rx="3" fill="#1d1d1f" />
    <path d="m150 34 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff4cf" />
  </g>
);

export const GlobeArt: React.FC = () => (
  <g>
    <Sparkles />
    <Shadow rx={44} />
    <circle cx="150" cy="62" r="40" fill="#63c9e2" />
    <path d="M150 22c-16 12-16 68 0 80M150 22c16 12 16 68 0 80M112 52h76M112 74h76" fill="none" stroke="#e9fbff" strokeWidth="2.5" />
    <ellipse cx="150" cy="62" rx="74" ry="20" transform="rotate(-18 150 62)" fill="none" stroke="#ffd25f" strokeWidth="4" />
    <circle cx="214" cy="42" r="6" fill="#ef3b4a" />
  </g>
);

/** Wide card: a robot following a dashed route on a graph */
export const AdvancedArt: React.FC = () => (
  <g>
    <g stroke="#9fd6e6" strokeWidth="2" fill="none" strokeLinecap="round">
      <path d="M40 14v96h230" />
      <path d="M270 110l-6-4M270 110l-6 4M40 14l-4 6M40 14l4 6" />
    </g>
    <path d="M40 110 C 90 108 100 60 140 56 S 200 44 238 30" fill="none" stroke="#ffd25f" strokeWidth="4" strokeDasharray="7 7" strokeLinecap="round" />
    <circle cx="40" cy="110" r="5" fill="#fff" />
    <circle cx="240" cy="30" r="8" fill="none" stroke="#7fe3d0" strokeWidth="3" />
    <g transform="translate(150 58) rotate(-18)">
      <rect x="-22" y="-16" width="44" height="32" rx="9" fill="#f3f5f0" />
      <rect x="-14" y="-9" width="28" height="18" rx="4" fill="#12a58f" />
      <rect x="-8" y="-4" width="4" height="8" fill="#fff" />
      <rect x="0" y="-4" width="4" height="8" fill="#fff" />
      <rect x="-26" y="-14" width="6" height="12" rx="2" fill="#1d2b3a" />
      <rect x="20" y="-14" width="6" height="12" rx="2" fill="#1d2b3a" />
    </g>
    <text x="226" y="20" fill="#fff" fontSize="11" fontFamily="monospace">(x, y)</text>
  </g>
);
