import type { ReactNode } from "react";

const Person = ({ x, y, s = 1, skin, hair, top, flip }: { x: number; y: number; s?: number; skin: string; hair: string; top: string; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-56 96C-56 44 -34 28 0 28S56 44 56 96Z" fill={top} />
    <path d="M-56 96C-56 44 -34 28 0 28C-22 42 -30 62 -30 96Z" fill="#000" opacity=".14" />
    <path d="M-13 14H13V34Q0 46 -13 34Z" fill={skin} /><path d="M-13 20Q0 32 13 22V28Q0 38 -13 28Z" fill="#000" opacity=".16" />
    <ellipse cx="0" cy="-8" rx="25" ry="29" fill={skin} />
    <path d="M-27 -6C-32 -44 -8 -48 6 -44C28 -42 30 -22 26 -8C22 -20 16 -26 4 -26C-10 -26 -20 -20 -27 -6Z" fill={hair} />
    <circle cx="7" cy="-6" r="2.6" fill="#1c1c28" /><circle cx="19" cy="-6" r="2.6" fill="#1c1c28" />
    <path d="M6 8Q13 14 19 8" stroke="#1c1c28" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </g>
);

/** Drawn on a 300 by 240 stage. */
export const scenes: Record<string, { ground: string; label: string; body: ReactNode }> = {
  discover: {
    ground: "#ffd23f",
    label: "An interview, with a question and an insight",
    body: (
      <>
        <circle cx="150" cy="250" r="150" fill="#ffbe1a" />
        <Person x={72} y={150} skin="#c98a5e" hair="#22202c" top="#2434c9" />
        <Person x={228} y={150} skin="#8f5a3a" hair="#3a1f16" top="#a3164f" flip />
        <path d="M30 26H124Q138 26 138 40V74Q138 88 124 88H100L84 106L82 88H30Q16 88 16 74V40Q16 26 30 26Z" fill="#fff" />
        <path d="M36 48H112M36 66H88" stroke="#b9bfce" strokeWidth="7" strokeLinecap="round" />
        <path d="M182 14H270Q284 14 284 28V68Q284 82 270 82H226L212 102L208 82H182Q168 82 168 68V28Q168 14 182 14Z" fill="#161c2e" />
        <path d="M226 24C212 24 205 34 206 44C207 52 214 54 215 62H237C238 54 245 52 246 44C247 34 240 24 226 24Z" fill="#ffd23f" /><path d="M216 67H236M219 74H233" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  decide: {
    ground: "#ff8a5c",
    label: "A board of ideas with one moved to the top",
    body: (
      <>
        <rect x="26" y="30" width="248" height="184" rx="14" fill="#b34a22" /><rect x="22" y="22" width="248" height="184" rx="14" fill="#fff" />
        <path d="M104 22V206M188 22V206" stroke="#e3e6ee" strokeWidth="3" />
        {[[36, "#2434c9"], [118, "#a3164f"], [202, "#0f7f63"]].map(([x, c]) => <rect key={x} x={x as number} y="36" width="44" height="9" rx="4.5" fill={c as string} />)}
        {[[34, 58, "#ffe48a"], [34, 106, "#cfd5ff"], [34, 154, "#ffd0de"], [116, 106, "#ffe48a"], [116, 154, "#c9eee2"], [200, 58, "#cfd5ff"], [200, 106, "#ffd0de"]].map(([x, y, c]) => (
          <g key={`${x}-${y}`}><rect x={x as number} y={y as number} width="58" height="40" rx="5" fill={c as string} /><path d={`M${(x as number) + 9} ${(y as number) + 14}h38M${(x as number) + 9} ${(y as number) + 26}h24`} stroke="#161c2e" strokeWidth="4" strokeLinecap="round" opacity=".45" /></g>
        ))}
        <g transform="translate(112 46) rotate(-7)"><rect x="5" y="7" width="74" height="52" rx="6" fill="#000" opacity=".2" /><rect width="74" height="52" rx="6" fill="#ffd23f" /><path d="M12 18H60M12 34H42" stroke="#161c2e" strokeWidth="5" strokeLinecap="round" /></g>
        <path d="M172 78L172 122L183 112L192 131L202 126L193 108L208 107Z" fill="#161c2e" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      </>
    ),
  },
  ship: {
    ground: "#35c4b5",
    label: "A phone showing a release switched on",
    body: (
      <>
        <circle cx="236" cy="54" r="86" fill="#5fd8ca" /><path d="M-700 200Q150 168 1000 200V240H-700Z" fill="#1e9c8f" />
        <rect x="104" y="20" width="112" height="206" rx="20" fill="#0d6d64" /><rect x="96" y="14" width="112" height="206" rx="20" fill="#161c2e" /><rect x="105" y="26" width="94" height="182" rx="11" fill="#fff" />
        <rect x="116" y="40" width="46" height="9" rx="4.5" fill="#161c2e" /><path d="M116 62H186M116 74H168" stroke="#c4cad8" strokeWidth="6" strokeLinecap="round" />
        <rect x="116" y="94" width="72" height="38" rx="19" fill="#0f7f63" /><circle cx="169" cy="113" r="15" fill="#fff" /><path d="M129 113L136 120L147 106" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="116" y="150" width="72" height="40" rx="8" fill="#2434c9" /><path d="M134 170H168" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(32 96)"><path d="M0 18L34 4L68 18V62L34 78L0 62Z" fill="#f28a45" /><path d="M0 18L34 32V78L0 62Z" fill="#b9541c" /><path d="M0 18L34 4L68 18L34 32Z" fill="#ffb27a" /><path d="M17 11L51 25V39" stroke="#fff" strokeWidth="6" fill="none" /></g>
        <g stroke="#fff" strokeWidth="7" strokeLinecap="round"><path d="M232 92H276M238 114H264M232 136H284" /></g>
      </>
    ),
  },
  measure: {
    ground: "#8f9bff",
    label: "Order mismatch falling from 20 percent to under half a percent",
    body: (
      <>
        <path d="M-700 206H1000V240H-700Z" fill="#6573f0" />
        <rect x="52" y="60" width="74" height="146" rx="8" fill="#2434c9" /><rect x="52" y="60" width="24" height="146" rx="8" fill="#17239a" />
        <rect x="176" y="196" width="74" height="10" rx="4" fill="#ffd23f" />
        <text x="89" y="48" textAnchor="middle" className="art-n">20%</text><text x="213" y="182" textAnchor="middle" className="art-n">&lt;0.5%</text>
        <path d="M140 72C190 76 210 100 213 140" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M196 126L213 146L229 125" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
};

export function LoopArt({ id }: { id: string }) {
  const s = scenes[id];
  return (
    <svg className="art" viewBox="0 0 300 240" preserveAspectRatio="xMidYMax meet" role="img" aria-label={s.label} style={{ background: s.ground }}>
      {s.body}
    </svg>
  );
}
