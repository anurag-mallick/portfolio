import type { ReactNode } from "react";

/** One drawing per project, each showing how the thing works. */
const paper = (x: number, y: number, r = 0, tone = "#fff") => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="4" y="6" width="84" height="108" rx="6" fill="#000" opacity=".16" />
    <rect width="84" height="108" rx="6" fill={tone} />
    <rect x="12" y="14" width="34" height="8" rx="4" fill="#161c26" />
    <path d="M12 38H72M12 52H72M12 66H52" stroke="#aeb8c2" strokeWidth="5" strokeLinecap="round" />
    <rect x="42" y="82" width="30" height="13" rx="6.5" fill="#f26a1b" />
  </g>
);
const tick = (x: number, y: number, ok = true) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="16" fill={ok ? "#0f7f63" : "#f26a1b"} />
    <path d={ok ? "M-7 0L-2 6L8 -6" : "M0 -8V2M0 7V8"} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const spokes = Array.from({ length: 17 }, (_, i) => {
  const a = (i / 17) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? 116 : 92;
  return { x: Math.round(240 + Math.cos(a) * r * 1.6), y: Math.round(135 + Math.sin(a) * r), old: i % 4 === 0 && i < 16 };
});

const art: Record<string, { ground: string; label: string; body: ReactNode }> = {
  "inhouse-payroll": {
    ground: "#0b6b76",
    label: "Payslips feeding one payroll dashboard",
    body: (
      <>
        <path d="M-600 230H1080V270H-600Z" fill="#084f58" />
        {paper(26, 96, -10)}{paper(74, 78, 4)}
        <path d="M172 130H206" stroke="#ffb27a" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 16" /><path d="M204 118L220 130L204 142" fill="none" stroke="#ffb27a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="236" y="36" width="218" height="156" rx="12" fill="#12202b" /><rect x="246" y="46" width="198" height="136" rx="5" fill="#f4f7f8" />
        <path d="M322 192H368L376 230H314Z" fill="#0a171f" /><rect x="292" y="226" width="106" height="9" rx="4.5" fill="#12202b" />
        <rect x="258" y="58" width="54" height="28" rx="5" fill="#cfe6e8" /><rect x="318" y="58" width="54" height="28" rx="5" fill="#ffd9bd" /><rect x="378" y="58" width="54" height="28" rx="5" fill="#ecd0dd" />
        {[34, 50, 42, 62, 56, 74].map((h, i) => <rect key={i} x={260 + i * 29} y={174 - h} width="18" height={h} rx="3" fill={i === 5 ? "#f26a1b" : "#0b7a86"} />)}
      </>
    ),
  },
  eor: {
    ground: "#2a2350",
    label: "A globe linking three regions",
    body: (
      <>
        {[[40, 40], [92, 210], [420, 60], [446, 200], [360, 28], [130, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#fff" opacity=".7" />)}
        <circle cx="240" cy="146" r="104" fill="#1c8f9b" /><path d="M240 42A104 104 0 0 0 240 250A150 150 0 0 1 240 42Z" fill="#0f6a76" />
        <g fill="none" stroke="#9fe0e2" strokeWidth="2.5" opacity=".6"><ellipse cx="240" cy="146" rx="44" ry="104" /><ellipse cx="240" cy="146" rx="82" ry="104" /><path d="M136 146H344M150 96H330M150 196H330" /></g>
        <g fill="none" strokeWidth="5" strokeLinecap="round"><path d="M166 126Q200 34 262 98" stroke="#ff9a5c" /><path d="M262 98Q318 74 316 172" stroke="#ff9a5c" /><path d="M166 126Q240 260 316 172" stroke="#f3a6c4" strokeDasharray="1 12" /></g>
        {[[166, 126, "US"], [262, 98, "EU"], [316, 172, "IN"]].map(([x, y, t]) => <g key={t as string} transform={`translate(${x} ${y})`}><path d="M0 0C-24 -22 -22 -48 0 -48S24 -22 0 0Z" fill="#fff" /><text y="-23" textAnchor="middle" fontSize="16" fontWeight="700" fill="#2a2350">{t}</text></g>)}
        <g transform="translate(360 156) rotate(8)">{paper(0, 0)}</g>
      </>
    ),
  },
  reconciliation: {
    ground: "#a81b56",
    label: "Two ledgers matched line by line, with one line flagged",
    body: (
      <>
        {[60, 292].map((x) => <g key={x}><rect x={x + 5} y="35" width="128" height="212" rx="10" fill="#000" opacity=".18" /><rect x={x} y="28" width="128" height="212" rx="10" fill="#fff" /><rect x={x} y="28" width="128" height="30" rx="10" fill="#161c26" /></g>)}
        {[84, 124, 164, 204].map((y, i) => (
          <g key={y}>
            <path d={`M76 ${y}H136`} stroke="#aeb8c2" strokeWidth="7" strokeLinecap="round" /><path d={`M152 ${y}H172`} stroke="#161c26" strokeWidth="7" strokeLinecap="round" />
            <path d={`M308 ${y}H328`} stroke={i === 2 ? "#f26a1b" : "#161c26"} strokeWidth="7" strokeLinecap="round" /><path d={`M344 ${y}H404`} stroke="#aeb8c2" strokeWidth="7" strokeLinecap="round" />
            <path d={`M190 ${y}H290`} stroke="#fff" strokeWidth="4" strokeDasharray={i === 2 ? "3 11" : undefined} strokeLinecap="round" />
            {tick(240, y, i !== 2)}
          </g>
        ))}
      </>
    ),
  },
  integration: {
    ground: "#123a4a",
    label: "A hub with 17 delivery partners, 4 of them original",
    body: (
      <>
        {spokes.map((s) => <path key={`l${s.x}-${s.y}`} d={`M240 135L${s.x} ${s.y}`} stroke={s.old ? "#ff9a5c" : "#4fc1c6"} strokeWidth={s.old ? 5 : 3} />)}
        {spokes.map((s) => <g key={`c${s.x}-${s.y}`}><circle cx={s.x} cy={s.y} r="13" fill={s.old ? "#f26a1b" : "#4fc1c6"} /><circle cx={s.x} cy={s.y} r="5" fill="#123a4a" /></g>)}
        <circle cx="240" cy="135" r="46" fill="#fff" />
        <path d="M214 122L240 110L266 122V150L240 162L214 150Z" fill="#ffb27a" /><path d="M214 122L240 134V162L214 150Z" fill="#d9702e" /><path d="M240 134L266 122V150L240 162Z" fill="#f28a45" /><path d="M227 116L253 128" stroke="#fff" strokeWidth="5" />
      </>
    ),
  },
  hyperlocal: {
    ground: "#cfe3d4",
    label: "A short delivery route across city blocks",
    body: (
      <>
        {[0, 1, 2, 3, 4].map((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} x={-20 + c * 108} y={-24 + r * 104} width="84" height="80" rx="8" fill={(c + r) % 4 === 1 ? "#7fbf94" : (c * 2 + r) % 3 === 0 ? "#f4f1e6" : "#e6ded0"} />))}
        <path d="M-20 178Q90 148 180 190T500 150" fill="none" stroke="#7cc7d6" strokeWidth="20" opacity=".9" />
        <path d="M76 236V66H292V162H400V92" fill="none" stroke="#fff" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M76 236V66H292V162H400V92" fill="none" stroke="#f26a1b" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="76" cy="236" r="13" fill="#fff" stroke="#161c26" strokeWidth="6" />
        <ellipse cx="400" cy="94" rx="20" ry="6" fill="#000" opacity=".2" /><path d="M400 92C362 56 366 10 400 10S438 56 400 92Z" fill="#a81b56" /><circle cx="400" cy="44" r="13" fill="#fff" />
        <g transform="translate(254 92)"><rect x="-4" y="2" width="76" height="44" rx="6" fill="#000" opacity=".16" /><rect x="-8" y="-6" width="52" height="42" rx="5" fill="#161c26" /><path d="M44 4H58L70 20V36H44Z" fill="#0b7a86" /><path d="M49 9H57L64 20H49Z" fill="#cfeff2" /><circle cx="8" cy="38" r="8" fill="#161c26" stroke="#fff" strokeWidth="3" /><circle cx="54" cy="38" r="8" fill="#161c26" stroke="#fff" strokeWidth="3" /></g>
      </>
    ),
  },
  returns: {
    ground: "#f0a04b",
    label: "A phone filming a parcel being opened",
    body: (
      <>
        <path d="M0 206H480V270H0Z" fill="#c9742b" />
        <ellipse cx="178" cy="234" rx="126" ry="12" fill="#000" opacity=".18" />
        <path d="M78 122L178 152V236L78 204Z" fill="#a9602a" /><path d="M278 122L178 152V236L278 204Z" fill="#d08a4e" /><path d="M78 122L178 96L278 122L178 152Z" fill="#6f3b17" />
        <path d="M78 122L178 152L150 176L46 142Z" fill="#c98148" /><path d="M278 122L178 152L208 176L312 142Z" fill="#e8ad75" />
        <path d="M150 128V74L178 62L208 74V128L178 142Z" fill="#0b7a86" /><path d="M150 74L178 86V142L150 128Z" fill="#075862" /><path d="M150 74L178 62L208 74L178 86Z" fill="#4fc1c6" />
        <g transform="translate(330 38) rotate(7)"><rect x="6" y="8" width="104" height="186" rx="16" fill="#000" opacity=".2" /><rect width="104" height="186" rx="16" fill="#161c26" /><rect x="8" y="14" width="88" height="158" rx="7" fill="#fdf1e2" />
          <path d="M24 84L52 94V126L24 116Z" fill="#a9602a" /><path d="M80 84L52 94V126L80 116Z" fill="#d08a4e" /><path d="M42 86V64L52 60L62 64V86L52 91Z" fill="#0b7a86" />
          <path d="M18 40V28H30M86 40V28H74M18 138V150H30M86 138V150H74" fill="none" stroke="#161c26" strokeWidth="4" strokeLinecap="round" /><circle cx="52" cy="160" r="7" fill="#d2263f" /></g>
      </>
    ),
  },
  hiring: {
    ground: "#4a57e0",
    label: "Candidate profiles being compared, with one selected",
    body: (
      <>
        <path d="M-600 214H1080V270H-600Z" fill="#3440bd" />
        {[[34, "#c98a5e", "#ffd23f"], [176, "#8f5a3a", "#ff8a5c"], [318, "#e0ac82", "#35c4b5"]].map(([x, skin, top], i) => (
          <g key={x as number} transform={`translate(${x} ${i === 1 ? 24 : 48})`}>
            <rect x="6" y="8" width="128" height="178" rx="14" fill="#000" opacity=".2" /><rect width="128" height="178" rx="14" fill="#fff" />
            <rect x="12" y="12" width="104" height="84" rx="9" fill={i === 1 ? "#dfe3ff" : "#eef0f6"} />
            <path d="M28 96C28 76 42 70 64 70S100 76 100 96Z" fill={top as string} /><circle cx="64" cy="50" r="20" fill={skin as string} /><path d="M43 48C40 24 58 24 68 26C86 26 88 40 85 50C80 40 74 38 66 38C54 38 48 40 43 48Z" fill="#22202c" />
            <path d="M16 114H92M16 130H112M16 146H72" stroke="#c4cad8" strokeWidth="7" strokeLinecap="round" />
            {i === 1 && <g>{tick(118, 164)}<rect width="128" height="178" rx="14" fill="none" stroke="#ffd23f" strokeWidth="7" /></g>}
          </g>
        ))}
        <g transform="translate(300 176)"><path d="M12 0H150Q164 0 164 14V46Q164 60 150 60H44L24 78V60H12Q-2 60 -2 46V14Q-2 0 12 0Z" fill="#161c2e" /><path d="M20 22H140M20 40H104" stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>
      </>
    ),
  },
};

export function ProjectArt({ id }: { id: string }) {
  const a = art[id];
  return (
    <svg className="art" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" role="img" aria-label={a.label} style={{ background: a.ground }}>
      {a.body}
    </svg>
  );
}
