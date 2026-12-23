export const changes = [
  { what: "Order mismatch between systems", where: "Shiprocket Omuni", from: "15%", to: "under 0.5%", a: 100, b: 3.3 },
  { what: "Time to evaluate a bid", where: "Maharashtra Metro", from: "60 days", to: "30 days", a: 100, b: 50 },
  { what: "Delivery time accuracy", where: "Shiprocket Omuni", from: "77%", to: "over 90%", a: 77, b: 90 },
  { what: "Logistics partners connected", where: "Shiprocket Omuni", from: "4", to: "17+", a: 23.5, b: 100 },
];

export const figures = [
  { value: "€275,000+", label: "annual recurring revenue in 6 months from a new employer of record platform" },
  { value: "500+", label: "clients on that platform across the US and EU" },
  { value: "₹3.5+ Cr", label: "saved through contract optimisation at Maharashtra Metro" },
  { value: "83%", label: "lower Google Maps API costs for hyperlocal delivery" },
];

export const projects = [
  {
    title: "Employer of record platform",
    area: "Global payroll",
    text: "A no-code employer of record and global payroll platform for US and EU markets, scaled to 500+ clients.",
    results: [["€275,000+", "ARR"], ["40%", "less compliance risk"]],
  },
  {
    title: "AI reconciliation",
    area: "Fintech automation",
    text: "Machine learning reconciliation for payroll and financial data, with an LLM that extracts transaction details from uploaded documents.",
    results: [["99.8%", "accuracy"], ["60%", "less manual effort"]],
  },
  {
    title: "Logistics integration",
    area: "Supply chain",
    text: "The full product lifecycle for logistics at Shiprocket Omuni, from partner integration to order synchronisation.",
    results: [["95%", "fewer serviceability issues"], ["<0.5%", "order mismatch"]],
  },
  {
    title: "Hyperlocal delivery",
    area: "Cost optimisation",
    text: "Reworked Google Maps API usage and address normalisation for a fashion retailer without lowering service standards.",
    results: [["83%", "lower map API costs"], ["₹5 lakh", "saved a month"]],
  },
  {
    title: "Returns tool with unboxing video",
    area: "Customer experience",
    text: "A returns tool that validates claims against unboxing video, so genuine claims are processed within 24 hours.",
    results: [["35%", "higher NPS"], ["30%", "fewer bad returns"]],
  },
];

export const builds = [
  {
    title: "Horizon IT",
    text: "IT asset and helpdesk management with ticketing, SLA tracking and email-to-ticket conversion.",
    tech: "Next.js, TypeScript, Prisma",
    live: "https://it-itam-project-management.vercel.app/login",
    code: "https://github.com/anurag-mallick/IT-Project-Management",
  },
  {
    title: "Decision DNA Tracker",
    text: "Records why a team made each decision, the hypothesis behind it and how it turned out.",
    tech: "Next.js, PostgreSQL, Drizzle, D3",
    live: "https://decision-dna-tracker.vercel.app",
    code: "https://github.com/anurag-mallick/decision-dna-tracker",
  },
  {
    title: "Horizon IT, self-hosted",
    text: "The same IT suite packaged with Docker and setup scripts for local and VM installations.",
    tech: "Next.js, Docker, Supabase",
    code: "https://github.com/anurag-mallick/IT-Project-Management-Local",
  },
];

export const articles = [
  {
    title: "From chaos to clarity: how we solved serviceability issues for major brands",
    text: "Optimising logistics serviceability for fashion and electronics brands.",
    href: "https://www.linkedin.com/pulse/from-chaos-clarity-how-we-solved-serviceability-issues-anurag-mallick-etdvc/",
  },
  {
    title: "How real-time dashboards transformed decision-making at Shiprocket Omuni",
    text: "What live data changed about daily operations in high-volume logistics.",
    href: "https://www.linkedin.com/pulse/how-real-time-dashboards-transformed-decision-making-omuni-mallick-cmwdc/",
  },
];

export const awards = [
  "Group Award for finalising 62 tenders worth ₹2,234 Cr in 9 months, Maharashtra Metro",
  "MD's Award for integrating the e-tender portal with 5D-BIM, Maharashtra Metro",
  "Outstanding Performance for implementing Government e-Marketplace",
];
