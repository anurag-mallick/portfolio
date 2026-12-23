/** Each measure starts at 100. The right side shows what was left after the work. */
const measures = [
  { name: "Bad returns", left: 70, change: "30% fewer" },
  { name: "US payroll processing time", left: 50, change: "50% less" },
  { name: "Manual reconciliation effort", left: 40, change: "60% less" },
  { name: "Manual scheduling and payment tasks", left: 30, change: "70% fewer" },
  { name: "Google Maps API cost", left: 17, change: "83% less" },
  { name: "Order mismatch", left: 2.5, change: "20% to under 0.5%" },
];
const y = (v: number) => 40 + (100 - v) * 4;

export function ImpactChart() {
  return (
    <figure className="impact">
      <figcaption>
        <strong>What was left after the change</strong>
        Each measure starts at 100.
      </figcaption>
      <svg viewBox="0 0 620 460" role="img" aria-label={`Change from a starting point of 100. ${measures.map((m) => `${m.name}: ${m.change}`).join(". ")}.`}>
        {[100, 75, 50, 25, 0].map((v) => (
          <g key={v}>
            <path className="grid" d={`M44 ${y(v)}H300`} />
            <text className="tick" x="34" y={y(v) + 5} textAnchor="end">{v}</text>
          </g>
        ))}
        {measures.map((m) => {
          const hero = m.name === "Order mismatch";
          return (
            <g key={m.name} className={hero ? "m hero-line" : "m"}>
              <path d={`M44 ${y(100)}L300 ${y(m.left)}`} />
              <circle cx="300" cy={y(m.left)} r={hero ? 7 : 5} />
              <text x="318" y={y(m.left) - 1}>{m.name}</text>
              <text className="c" x="318" y={y(m.left) + 17}>{m.change}</text>
            </g>
          );
        })}
        <circle className="origin" cx="44" cy={y(100)} r="7" />
      </svg>
      {/* On phones the same figures read better as bars. */}
      <ul>
        {measures.map((m) => (
          <li key={m.name}><span>{m.name}</span> <b>{m.change}</b><i style={{ width: `${m.left}%` }} /></li>
        ))}
      </ul>
    </figure>
  );
}
