import type { ReactNode } from "react";
import type { AreaId } from "@/lib/data/areas";
import { scenes } from "./LoopArt";

const INK = "#161c2e";
const tick = (x: number, y: number, ok = true, r = 17) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={ok ? "#0f7f63" : "#f26a1b"} /><path d={ok ? "M-7 0L-2 6L8 -6" : "M0 -8V2M0 7V8"} stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const coin = (x: number, y: number, r: number, t: string) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx="6" cy="8" rx={r} ry={r} fill="#000" opacity=".2" /><circle r={r} fill="#e39a1f" /><circle cx="-3" cy="-3" r={r - 3} fill="#ffc94d" /><circle cx="-3" cy="-3" r={r - 11} fill="none" stroke="#e39a1f" strokeWidth="4" /><text x="-3" y={r * 0.33} textAnchor="middle" fontSize={r} fontWeight="800" fill="#7a4a08">{t}</text></g>
);
const box = (x: number, y: number, s: number, c: [string, string, string]) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 30L60 56V130L0 102Z" fill={c[0]} /><path d="M120 30L60 56V130L120 102Z" fill={c[1]} /><path d="M0 30L60 4L120 30L60 56Z" fill={c[2]} />
    <path d="M30 17L90 43V62" stroke="#fff" strokeWidth="11" fill="none" opacity=".9" /><path d="M74 100L92 92M74 112L84 107" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
  </g>
);
const kraft: [string, string, string] = ["#a9602a", "#d08a4e", "#e8b47e"];
const teal: [string, string, string] = ["#075862", "#0b7a86", "#4fc1c6"];

const art: Record<AreaId | "all", { label: string; body: ReactNode }> = {
  all: {
    label: "The product loop in four pictures: discover, decide, ship and measure",
    body: (
      <>
        {["discover", "decide", "ship", "measure"].map((id, i) => {
          const s = scenes[id];
          const x = i % 2 ? 330 : 0;
          const y = i > 1 ? 290 : 0;
          return (
            <svg key={id} x={x} y={y} width="310" height="270" viewBox="0 0 310 270">
              <defs><clipPath id={`tile-${id}`}><rect width="310" height="270" rx="26" /></clipPath></defs>
              <g clipPath={`url(#tile-${id})`}>
                <rect width="310" height="270" fill={s.ground} />
                <g transform="translate(5 -2)">{s.body}</g>
                <rect y="222" width="310" height="48" fill="#fff" />
                <text x="20" y="254" className="art-n" fontSize="23">{["Discover", "Decide", "Ship", "Measure"][i]}</text>
              </g>
            </svg>
          );
        })}
      </>
    ),
  },
  payroll: {
    label: "A payslip in front of a globe, with coins in three currencies",
    body: (
      <>
        <circle cx="390" cy="250" r="226" fill="#0c7d89" /><path d="M390 24A226 226 0 0 0 390 476A330 330 0 0 1 390 24Z" fill="#004f59" />
        <g fill="none" stroke="#7fd6db" strokeWidth="3" opacity=".55"><ellipse cx="390" cy="250" rx="92" ry="226" /><ellipse cx="390" cy="250" rx="172" ry="226" /><path d="M164 250H616M194 142H586M194 358H586" /></g>
        <path d="M250 118Q420 -10 560 150" stroke="#ffb066" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M560 150Q640 280 540 386" stroke="#ffb066" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray="1 18" />
        {[[250, 118], [560, 150], [540, 386]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="17" fill="#fff" /><circle cx={x} cy={y} r="8" fill="#a3164f" /></g>)}
        <g transform="translate(70 116) rotate(-7)">
          <rect x="12" y="16" width="290" height="372" rx="18" fill="#000" opacity=".22" /><rect width="290" height="372" rx="18" fill="#fff" /><path d="M0 18Q0 0 18 0H272Q290 0 290 18V66H0Z" fill="#a3164f" />
          <text x="26" y="43" fontSize="25" fontWeight="800" fill="#fff">Payslip</text><circle cx="254" cy="33" r="15" fill="#ffc2d8" />
          {["Earnings", "Deductions", "Statutory"].map((t, i) => <g key={t} transform={`translate(26 ${108 + i * 50})`}><text fontSize="19" fontWeight="600" fill="#4b5563">{t}</text><rect x="152" y="-13" width={[86, 58, 70][i]} height="13" rx="6.5" fill={["#0b7a86", "#f0a04b", "#8f9bff"][i]} /><path d="M0 18H238" stroke="#e3e6ee" strokeWidth="2" /></g>)}
          <rect x="22" y="270" width="246" height="74" rx="14" fill="#e6f4f4" /><text x="42" y="315" fontSize="25" fontWeight="800" fill="#00616c">Paid</text>{tick(236, 307, true, 21)}
        </g>
        {coin(430, 470, 54, "₹")}{coin(536, 494, 42, "€")}{coin(340, 516, 36, "$")}
      </>
    ),
  },
  logistics: {
    label: "Parcels loading into a delivery van beside a route to three addresses",
    body: (
      <>
        <circle cx="430" cy="190" r="186" fill="#ff8a45" />
        <path d="M44 128C150 20 250 210 360 100S560 70 592 176" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" /><path d="M44 128C150 20 250 210 360 100S560 70 592 176" fill="none" stroke="#1d0d03" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 16" />
        {[[44, 128, "#1d0d03"], [360, 100, "#a3164f"], [592, 176, "#0b7a86"]].map(([x, y, c]) => <g key={x as number} transform={`translate(${x} ${y})`}><ellipse rx="20" ry="6" fill="#000" opacity=".2" /><path d="M0 0C-36 -36 -32 -80 0 -80S36 -36 0 0Z" fill={c as string} /><circle cy="-49" r="12" fill="#fff" /></g>)}
        <path d="M0 470H640V560H0Z" fill="#c94c0c" /><path d="M0 470H640V480H0Z" fill="#ffb27a" />
        {box(18, 336, 1.12, kraft)}{box(120, 360, 0.92, teal)}{box(66, 238, 0.95, ["#7c1140", "#a3164f", "#e0588f"])}
        <g transform="translate(238 232)">
          <ellipse cx="196" cy="250" rx="206" ry="16" fill="#000" opacity=".22" />
          <path d="M0 22Q0 0 22 0H246V232H0Z" fill="#fff" /><path d="M0 22Q0 0 22 0H60V232H0Z" fill="#e4e0dc" />
          <path d="M246 52H312Q328 52 336 66L372 130Q390 136 390 156V232H246Z" fill="#1d0d03" /><path d="M268 72H308L342 130H268Z" fill="#a9e3e8" /><path d="M268 72H288L316 130H268Z" fill="#fff" opacity=".4" />
          <path d="M96 78L150 54L204 78V138L150 164L96 138ZM96 78L150 104L204 78M150 104V164" fill="none" stroke="#f2641a" strokeWidth="11" strokeLinejoin="round" />
          <rect x="0" y="196" width="390" height="36" fill="#f0a04b" /><rect x="372" y="176" width="18" height="16" rx="4" fill="#fff3c4" />
          {[80, 316].map((c) => <g key={c}><circle cx={c} cy="232" r="38" fill={INK} /><circle cx={c} cy="232" r="17" fill="#c4cad8" /><circle cx={c} cy="232" r="6" fill={INK} /></g>)}
        </g>
      </>
    ),
  },
  ai: {
    label: "Documents passing through a model and coming out as checked records",
    body: (
      <>
        <circle cx="318" cy="280" r="236" fill="#8a0f41" />
        {[[4, 74, -9], [22, 214, 5], [0, 356, -4]].map(([x, y, r], i) => (
          <g key={y} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="8" y="10" width="124" height="148" rx="10" fill="#000" opacity=".22" /><rect width="124" height="148" rx="10" fill="#fff" /><rect x="16" y="18" width="52" height="11" rx="5.5" fill={["#a3164f", "#2434c9", "#0b7a86"][i]} /><path d="M16 50H106M16 70H106M16 90H76" stroke="#c4cad8" strokeWidth="7" strokeLinecap="round" /><rect x="62" y="110" width="46" height="20" rx="10" fill="#ffd23f" /></g>
        ))}
        <g fill="none" stroke="#ffc2d8" strokeWidth="6" strokeLinecap="round"><path d="M142 140C190 140 184 226 224 236" /><path d="M160 286H222" /><path d="M136 424C190 424 184 340 224 328" /><path d="M412 236C444 220 430 128 462 118" /><path d="M414 282H462" /><path d="M412 328C444 344 430 436 462 446" /></g>
        <g transform="translate(222 186)">
          <rect x="10" y="14" width="190" height="190" rx="38" fill="#000" opacity=".25" /><rect width="190" height="190" rx="38" fill={INK} />
          {[38, 76, 114, 152].map((n) => <path key={n} d={`M${n} 0V-20M${n} 190V210`} stroke="#ffc2d8" strokeWidth="9" strokeLinecap="round" />)}
          <g stroke="#6f7ba0" strokeWidth="4">{[50, 95, 140].flatMap((a) => [68, 122].map((b) => <path key={`${a}${b}`} d={`M44 ${a}L95 ${b}L146 ${a}`} fill="none" />))}</g>
          {[50, 95, 140].map((y, i) => <g key={y}><circle cx="44" cy={y} r="13" fill="#ffd23f" /><circle cx="146" cy={y} r="13" fill={["#4fd0c4", "#4fd0c4", "#ff8a5c"][i]} /></g>)}{[68, 122].map((y) => <circle key={y} cx="95" cy={y} r="17" fill="#fff" />)}
        </g>
        {[74, 238, 402].map((y, i) => (
          <g key={y} transform={`translate(462 ${y})`}><rect x="7" y="9" width="172" height="88" rx="16" fill="#000" opacity=".22" /><rect width="172" height="88" rx="16" fill="#fff" /><path d="M22 32H84M22 54H64" stroke="#c4cad8" strokeWidth="8" strokeLinecap="round" />{tick(136, 44, i !== 2, 22)}</g>
        ))}
      </>
    ),
  },
  data: {
    label: "A dashboard on a monitor with a magnifying glass over one bar",
    body: (
      <>
        <circle cx="330" cy="270" r="240" fill="#1b4a72" />
        <path d="M252 424H388L408 500H232Z" fill="#0a2036" /><rect x="196" y="492" width="248" height="18" rx="9" fill="#58dbc9" />
        <rect x="42" y="66" width="556" height="370" rx="26" fill="#000" opacity=".22" /><rect x="34" y="54" width="556" height="370" rx="26" fill={INK} /><rect x="52" y="72" width="520" height="334" rx="12" fill="#f5f7fa" />
        <rect x="52" y="72" width="78" height="334" rx="12" fill="#dfe6ee" />{[104, 144, 184, 224].map((y, i) => <rect key={y} x="74" y={y} width="34" height="20" rx="6" fill={i === 1 ? "#12304f" : "#a9b6c6"} />)}
        {[["#58dbc9", 150], ["#ffd23f", 290], ["#ffc2d8", 430]].map(([c, x]) => <g key={x as number}><rect x={x as number} y="92" width="124" height="70" rx="12" fill={c as string} /><rect x={(x as number) + 16} y="108" width="50" height="9" rx="4.5" fill={INK} opacity=".55" /><rect x={(x as number) + 16} y="128" width="78" height="18" rx="6" fill={INK} /></g>)}
        <rect x="150" y="180" width="264" height="206" rx="12" fill="#fff" />{[64, 104, 82, 138, 118, 160].map((h, i) => <rect key={i} x={170 + i * 39} y={370 - h} width="25" height={h} rx="5" fill={i === 3 ? "#f2641a" : "#1b4a72"} />)}
        <rect x="430" y="180" width="124" height="206" rx="12" fill="#fff" /><circle cx="492" cy="244" r="38" fill="none" stroke="#dfe6ee" strokeWidth="18" /><path d="M492 206A38 38 0 1 1 456 256" fill="none" stroke="#a3164f" strokeWidth="18" /><path d="M448 314H536M448 336H520M448 358H530" stroke="#c4cad8" strokeWidth="8" strokeLinecap="round" />
        <g><path d="M376 376L462 478" stroke="#0a2036" strokeWidth="36" strokeLinecap="round" /><path d="M372 370L460 474" stroke="#ffd23f" strokeWidth="24" strokeLinecap="round" /><circle cx="306" cy="296" r="94" fill="#eafcf9" /><rect x="272" y="236" width="64" height="122" rx="9" fill="#f2641a" /><rect x="272" y="236" width="22" height="122" rx="9" fill="#c94c0c" /><path d="M240 358H372" stroke={INK} strokeWidth="6" strokeLinecap="round" /><circle cx="306" cy="296" r="94" fill="none" stroke="#ffd23f" strokeWidth="18" /><path d="M244 262A72 72 0 0 1 282 228" stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round" /></g>
      </>
    ),
  },
};

export function HeroArt({ area }: { area: AreaId | "all" }) {
  return (
    <svg className="heroart" viewBox="0 0 640 560" role="img" aria-label={art[area].label}>
      {art[area].body}
    </svg>
  );
}
