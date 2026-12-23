import { experiences } from "./experience";

export type Line = "works" | "product" | "payroll";

export const lines: Record<Line, string> = {
  works: "Engineering and procurement",
  product: "Product and logistics",
  payroll: "Payroll and AI",
};

/** Topics a visitor can filter by. Each pattern runs against achievement text. */
export const topics = [
  { id: "payroll", label: "Payroll", match: /payroll|EOR|paychex/i },
  { id: "logistics", label: "Logistics", match: /logistic|delivery|returns|inventory flows|order mismatch|serviceability|sourcing/i },
  { id: "ai", label: "AI and automation", match: /\bAI\b|ML-assisted|chatgpt|n8n|automat|predictive|k-means/i },
  { id: "procurement", label: "Procurement", match: /tender|procure|pre-bid|purchase order/i },
  { id: "data", label: "Data and research", match: /dashboard|analytics|interview|market research|k-means|benchmark|analyze/i },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export interface Station {
  id: string;
  name: string;
  short: string;
  line: Line;
  /** Label position on the wide map and on the tall map. */
  wide: { x: number; y: number; label: "above" | "below" | "right" };
  tall: { x: number; y: number };
  interchange?: boolean;
}

/** In travel order, oldest first. Ids match entries in experience.ts. */
export const stations: Station[] = [
  { id: "nit", name: "NIT Nagpur", short: "2012–16", line: "works", wide: { x: 130, y: 96, label: "below" }, tall: { x: 60, y: 50 } },
  { id: "metro", name: "Maharashtra Metro", short: "2016–19", line: "works", wide: { x: 420, y: 96, label: "below" }, tall: { x: 60, y: 140 } },
  { id: "mba", name: "IIM Lucknow", short: "2019–21", line: "works", wide: { x: 770, y: 266, label: "below" }, tall: { x: 130, y: 270 }, interchange: true },
  { id: "3m", name: "3M India", short: "2020", line: "product", wide: { x: 930, y: 266, label: "below" }, tall: { x: 130, y: 360 } },
  { id: "shiprocket", name: "Shiprocket", short: "2021–23", line: "product", wide: { x: 1130, y: 96, label: "above" }, tall: { x: 130, y: 450 } },
  { id: "avance", name: "Avance (Wisestep)", short: "2023–25", line: "payroll", wide: { x: 1230, y: 266, label: "right" }, tall: { x: 60, y: 580 }, interchange: true },
  { id: "bluspring", name: "Bluspring", short: "2025–now", line: "payroll", wide: { x: 1010, y: 480, label: "above" }, tall: { x: 60, y: 670 } },
];

/** Newest first, for the career list. */
export const stops = [...stations].reverse().map((s) => {
  const item = experiences.find((e) => e.id === s.id);
  if (!item) throw new Error(`No experience entry for station "${s.id}"`);
  return { ...s, item };
});

export function matches(text: string, topic: TopicId | null) {
  if (!topic) return true;
  return topics.find((t) => t.id === topic)!.match.test(text);
}
