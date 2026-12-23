import { stations, stops, matches, type Station, type TopicId } from "@/lib/data/journey";

const WIDE = {
  works: "M-3000 96H560Q590 96 611 117L739 245Q760 266 780 266",
  product: "M770 266H920Q950 266 971 245L1099 117Q1120 96 1150 96H1190Q1230 96 1230 136V266",
  payroll: "M1230 266V400Q1230 480 1150 480H1010",
  next: "M1010 480H790",
};
const TALL = {
  works: "M60 -400V170Q60 190 74 204L116 246Q130 260 130 270",
  product: "M130 270V480Q130 500 116 514L74 556Q60 570 60 580",
  payroll: "M60 580V670",
  next: "M60 670V770",
};

function isLit(s: Station, topic: TopicId | null) {
  if (!topic) return true;
  const stop = stops.find((x) => x.id === s.id)!;
  return stop.item.achievements.some((a) => matches(a, topic));
}

function Stop({ s, x, y, label, lit }: { s: Station; x: number; y: number; label: "above" | "below" | "left" | "right"; lit: boolean }) {
  const pos =
    label === "right"
      ? { x: x + 32, y: y - 2, anchor: "start" as const }
      : label === "left"
        ? { x: x - 32, y: y - 2, anchor: "end" as const }
        : { x, y: label === "below" ? y + 50 : y - 52, anchor: "middle" as const };
  return (
    <a href={`#${s.id}`} className={lit ? "stop" : "stop dim"} aria-label={`${s.name}, ${s.short}. Go to details`}>
      <rect className="hit" x={label === "right" ? x - 26 : label === "left" ? x - 234 : x - 80} y={y - 40} width={label === "right" || label === "left" ? 260 : 160} height={80} />
      <circle className="mark" cx={x} cy={y} r={s.interchange ? 20 : 15} />
      {s.interchange && <circle className="core" cx={x} cy={y} r={8} />}
      <text x={pos.x} y={pos.y} textAnchor={pos.anchor}>
        <tspan className="n">{s.name}</tspan>
        <tspan className="p" x={pos.x} dy="22">{s.short}</tspan>
      </text>
    </a>
  );
}

export function RouteMap({ topic, tall }: { topic: TopicId | null; tall?: boolean }) {
  const d = tall ? TALL : WIDE;
  const next = tall ? { x: 60, y: 770 } : { x: 790, y: 480 };
  return (
    <svg
      className={tall ? "map tall" : "map wide"}
      viewBox={tall ? "0 0 340 810" : "0 0 1440 560"}
      role="group"
      aria-label="Career drawn as a metro map, from NIT Nagpur in 2012 to Bluspring today"
    >
      <path className="ln works" d={d.works} />
      <path className="ln product" d={d.product} />
      <path className="ln payroll" d={d.payroll} />
      <path className="ln next" d={d.next} />
      {!tall && (
        <g className="train" opacity="0" aria-hidden="true">
          <rect x="-46" y="-8" width="92" height="16" rx="8" />
          <path d="M-34 0H34" />
          <animateMotion dur="9s" begin="0.6s" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .3 1"
            path="M-60 96H560Q590 96 611 117L739 245Q760 266 780 266H920Q950 266 971 245L1099 117Q1120 96 1150 96H1190Q1230 96 1230 136V400Q1230 480 1150 480H1010" />
          <animate attributeName="opacity" dur="9s" begin="0.6s" values="1;1;0" keyTimes="0;.94;1" />
        </g>
      )}
      {stations.map((s) => (
        <Stop
          key={s.id}
          s={s}
          x={tall ? s.tall.x : s.wide.x}
          y={tall ? s.tall.y : s.wide.y}
          label={tall ? "right" : s.wide.label}
          lit={isLit(s, topic)}
        />
      ))}
      <a href="#contact" className="stop nextstop" aria-label="Next stop: a senior product role. Go to contact">
        <rect className="hit" x={next.x - 80} y={next.y - 40} width={tall ? 300 : 160} height={80} />
        <circle className="mark" cx={next.x} cy={next.y} r="15" />
        <text x={tall ? next.x + 32 : next.x} y={tall ? next.y - 2 : next.y - 52} textAnchor={tall ? "start" : "middle"}>
          <tspan className="n">Next stop</tspan>
          <tspan className="p" x={tall ? next.x + 32 : next.x} dy="22">Senior product role</tspan>
        </text>
      </a>
    </svg>
  );
}
