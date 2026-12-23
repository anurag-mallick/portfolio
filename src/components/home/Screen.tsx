import type { AreaId } from "@/lib/data/areas";

type Tone = "ok" | "warn" | "wait";
interface View {
  title: string;
  note: string;
  head: string[];
  rows: (string | { t: string; tone: Tone })[][];
}

const ok = (t: string) => ({ t, tone: "ok" as const });
const warn = (t: string) => ({ t, tone: "warn" as const });
const wait = (t: string) => ({ t, tone: "wait" as const });

/** Simplified screens with sample values, showing the kind of product behind each chapter. */
const views: Record<AreaId, View> = {
  payroll: {
    title: "Payroll run",
    note: "Ready for finance approval",
    head: ["Step", "Owner", "Status"],
    rows: [
      ["Earnings", "Payroll", ok("Complete")],
      ["Deductions", "Payroll", ok("Complete")],
      ["Statutory checks", "Compliance", warn("2 to review")],
      ["Variance against last run", "Finance", ok("Within limit")],
      ["Approval", "Finance", wait("Waiting")],
    ],
  },
  logistics: {
    title: "Order status sync",
    note: "Store and courier compared",
    head: ["Order", "Store", "Courier", "Sync"],
    rows: [
      ["SO-2041", "Shipped", "In transit", ok("Match")],
      ["SO-2042", "Delivered", "Delivered", ok("Match")],
      ["SO-2043", "Packed", "Picked up", warn("Updated")],
      ["SO-2044", "Return raised", "Return pickup", ok("Match")],
      ["SO-2045", "Shipped", "Out for delivery", ok("Match")],
    ],
  },
  ai: {
    title: "Document reconciliation",
    note: "Extracted by the model, checked by rules",
    head: ["Field", "Document", "Record", "Result"],
    rows: [
      ["Payee", "Vendor A", "Vendor A", ok("Match")],
      ["Date", "28 Nov", "28 Nov", ok("Match")],
      ["Amount", "₹52,900", "₹52,875", warn("Bank fee")],
      ["Reference", "INV-1043", "INV-1043", ok("Match")],
      ["Tax code", "Missing", "194C", wait("To review")],
    ],
  },
  data: {
    title: "Payroll cost and variance",
    note: "By business unit, against plan",
    head: ["Unit", "Cost", "Variance"],
    rows: [
      ["Unit A", "bar:92", ok("+0.4%")],
      ["Unit B", "bar:74", ok("−0.8%")],
      ["Unit C", "bar:61", warn("+3.1%")],
      ["Unit D", "bar:48", ok("+0.2%")],
      ["Unit E", "bar:33", ok("−0.5%")],
    ],
  },
};

export function Screen({ area }: { area: AreaId }) {
  const v = views[area];
  return (
    <figure className="screen">
      <div className="pane">
        <div className="bar-top"><strong>{v.title}</strong><span>{v.note}</span></div>
        <table>
          <thead><tr>{v.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {v.rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) =>
                  typeof c !== "string" ? (
                    <td key={i}><span className={`tag ${c.tone}`}>{c.t}</span></td>
                  ) : c.startsWith("bar:") ? (
                    <td key={i} className="cost"><i style={{ width: `${c.slice(4)}%` }} /></td>
                  ) : (
                    <td key={i}>{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>Illustrative screen with sample data</figcaption>
    </figure>
  );
}
