import { experiences } from "./experience";

export type AreaId = "payroll" | "logistics" | "ai" | "data";

/** Each area is one chapter of the home page, in this order. */
export const areas: { id: AreaId; label: string; short: string; intro: string }[] = [
  {
    id: "payroll",
    label: "Payroll and fintech",
    short: "Payroll",
    intro: "I built a no-code employer of record and global payroll platform for the US and EU, and now lead the rollout of an in-house payroll system.",
  },
  {
    id: "logistics",
    label: "Logistics and commerce",
    short: "Logistics",
    intro: "At Shiprocket Omuni I owned delivery, returns and partner integrations, from the first requirement to the result.",
  },
  {
    id: "ai",
    label: "AI and automation",
    short: "AI",
    intro: "I have brought machine learning reconciliation, LLM document extraction and AI agents into everyday operations work.",
  },
  {
    id: "data",
    label: "Data and internal tools",
    short: "Data",
    intro: "I have launched payroll dashboards, connected CRM and internal systems, and used research to decide what to build next. I also build tools of my own.",
  },
];

/** Roles and degrees shown in the career section, newest first. */
export const roles = ["bluspring", "avance", "shiprocket", "3m", "mba", "metro", "nit"].map((id) => {
  const item = experiences.find((e) => e.id === id);
  if (!item) throw new Error(`No experience entry for "${id}"`);
  return item;
});
