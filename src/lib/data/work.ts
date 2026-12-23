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
    title: "In-house payroll system",
    id: "inhouse-payroll",
    problem: "Payroll needed a scalable foundation for earnings, deductions and statutory approvals.",
    did: ["Led the rollout of a compliant in-house payroll system", "Standardised payroll workflows with HR, Finance and IT", "Integrated Salesforce CRM with internal systems to automate user management"],
    outcome: "Payroll follows standard workflows, and real-time dashboards show costs, variances and operational metrics.",
    area: "Enterprise payroll",
    text: "A compliant in-house payroll system at Bluspring, with standard workflows and real-time dashboards.",
    results: [["In-house", "payroll system"], ["Real-time", "cost and variance dashboards"]],
  },
  {
    title: "Employer of record platform",
    id: "eor",
    problem: "Global hiring was painful for clients, especially compliance, and the US and EU markets carried a lot of uncertainty.",
    did: ["Interviewed 50+ users and built around the problems they raised first", "Shaped a no-code platform for employer of record services and global payroll", "Led the Paychex integration, which cut US payroll processing time by 50%"],
    outcome: "It reached €275,000+ ARR in 6 months across 500+ clients, with 40% less compliance risk.",
    area: "Global payroll",
    text: "A no-code employer of record and global payroll platform for US and EU markets, scaled to 500+ clients.",
    results: [["€275,000+", "ARR"], ["40%", "less compliance risk"]],
  },
  {
    title: "AI reconciliation",
    id: "reconciliation",
    problem: "Operations and finance spent 15+ hours a week matching payroll and financial records by hand.",
    did: ["Introduced machine learning to assist the reconciliation workflow", "Used an LLM to extract transaction details from uploaded documents", "Automated scheduling and payment tasks with n8n and AI agents"],
    outcome: "Manual effort fell by 60% at 99.8% accuracy, and the teams got those 15+ hours a week back.",
    area: "Fintech automation",
    text: "Machine learning reconciliation for payroll and financial data, with an LLM that extracts transaction details from uploaded documents.",
    results: [["99.8%", "accuracy"], ["60%", "less manual effort"]],
  },
  {
    title: "Logistics integration",
    id: "logistics",
    problem: "Order status disagreed between systems 15% of the time, and only 4 logistics partners were connected.",
    did: ["Integrated Shiprocket with the logistics management system end to end", "Rebuilt order synchronisation and inventory flows across systems", "Added same-day and next-day delivery intelligence"],
    outcome: "Mismatches fell below 0.5%, partners grew from 4 to 17+, and delivery time accuracy rose from 77% to over 90%.",
    area: "Supply chain",
    text: "The full product lifecycle for logistics at Shiprocket Omuni, from partner integration to order synchronisation.",
    results: [["95%", "fewer serviceability issues"], ["<0.5%", "order mismatch"]],
  },
  {
    title: "Hyperlocal delivery",
    id: "hyperlocal",
    problem: "Hyperlocal delivery for a fashion retailer depended on the Google Maps API, and the cost needed to come down.",
    did: ["Added address normalisation", "Optimised how hyperlocal delivery used the Maps API"],
    outcome: "Maps API costs fell by 83%, which saves ₹5 lakh a month.",
    area: "Cost optimisation",
    text: "Reworked Google Maps API usage and address normalisation for a fashion retailer without lowering service standards.",
    results: [["83%", "lower map API costs"], ["₹5 lakh", "saved a month"]],
  },
  {
    title: "Returns tool with unboxing video",
    id: "returns",
    problem: "Returns needed a reliable way to tell genuine claims from bad ones and to keep customer trust.",
    did: ["Added unboxing video capture to the returns process", "Built a returns tool that checks each claim against its video"],
    outcome: "Claims are processed within 24 hours, bad returns fell by 30% and NPS rose by 35%.",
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
