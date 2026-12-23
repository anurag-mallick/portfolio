import {
  Package,
  Briefcase,
  Repeat,
  FileText,
  Search,
  BarChart3,
  TrendingUp,
  Handshake,
  Lightbulb,
  Link as LinkIcon,
  Database,
  PenTool,
  LayoutGrid,
  BarChart,
  Calculator,
  Activity,
  MousePointer2,
  Trello,
  Gauge,
  Presentation,
  type LucideIcon,
} from "lucide-react";

export const coreCompetencies = [
  {
    name: "Product Ownership",
    icon: Package,
    story:
      "I built a no-code employer of record and global payroll platform at Avance (Wisestep) for the US and EU. I started from the problems raised in 50+ user interviews. It reached €275,000+ ARR in 6 months across 500+ clients.",
  },
  {
    name: "User Research",
    icon: Search,
    story:
      "I ran 50+ user interviews at Avance (Wisestep) and used A/B tests on the core flows. User satisfaction scores rose by 25%.",
  },
  {
    name: "Requirement Gathering",
    icon: FileText,
    story:
      "At Shiprocket Omuni I mapped inventory and order status requirements across systems before changing how they synchronise. Order mismatch fell from 20% to under 0.5%.",
  },
  {
    name: "Stakeholder Alignment",
    icon: Handshake,
    story:
      "At Bluspring I work with HR, Finance and IT on one standard for payroll workflows, covering earnings, deductions and statutory approvals.",
  },
  {
    name: "Data Analytics",
    icon: BarChart3,
    story:
      "At Bluspring I launched real-time payroll and finance dashboards that show costs, variances and operational metrics. At 3M India I created a nationwide dashboard for leads and spare parts inventory.",
  },
  {
    name: "Process Improvement",
    icon: TrendingUp,
    story:
      "Operations and Finance at Avance (Wisestep) spent 15+ hours a week matching records by hand. Machine learning reconciliation reduced manual effort by 60% at 99.8% accuracy.",
  },
  {
    name: "API Integration",
    icon: LinkIcon,
    story:
      "I led the Paychex integration that cut US payroll processing time by 50%. At Shiprocket Omuni I took connected logistics partners from 4 to 17+.",
  },
  {
    name: "Program Management",
    icon: Briefcase,
    story:
      "At Maharashtra Metro I ran 20+ pre-bid meetings with 50+ experts and drafted 40+ tender documents worth ₹4,000+ Cr. Bid evaluation time fell from 60 to 30 days.",
  },
];

export const technicalSkills = [
  {
    name: "Jira",
    icon: Trello,
    story:
      "I see Jira as a communication tool rather than just a tracking tool. When implementing hyperlocal delivery at Shiprocket, I used the backlog to keep our priorities transparent so that the engineering team always knew which technical hurdle was the most critical.",
  },
  {
    name: "Figma",
    icon: PenTool,
    story:
      "Whenever I'm proposing a new feature, I like to start with a prototype in Figma. It’s a great way to say, 'Is this what you meant?' to a stakeholder before we commit any code. It saves time and ensures alignment.",
  },
  {
    name: "SQL",
    icon: Database,
    story:
      "I enjoy digging into the data. Whether it’s using SQL to find an anomaly in a payroll run or to gather insights for a new feature, I use it to find the evidence needed for informed choices.",
  },
  {
    name: "Tableau",
    icon: LayoutGrid,
    story:
      "Built interactive dashboards that provide real-time visibility into payroll costs for 1,00,000+ associates, enabling data-driven decision-making at the highest levels.",
  },
  {
    name: "PowerBI",
    icon: BarChart,
    story:
      "Used PowerBI to visualize supply chain metrics and procurement performance at Metro Rail, identifying significant cost-saving opportunities.",
  },
  {
    name: "SPSS",
    icon: Calculator,
    story:
      "Applied K-means clustering in SPSS for Instagram user segmentation and built predictive models that reduced costs by 20% for a media start-up.",
  },
  {
    name: "QlikSense",
    icon: Activity,
    story:
      "Utilized QlikSense for complex financial reconciliation, reducing manual effort by 60% with 99.8% accuracy.",
  },
  {
    name: "Balsamiq",
    icon: MousePointer2,
    story:
      "Used for rapid low-fidelity wireframing during the requirement gathering phase to align with stakeholders quickly.",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  icon: LucideIcon;
  credentialId?: string;
  /** URL to a logo image for the certification */
  logoUrl?: string;
}

export const certifications: Certification[] = [
  {
    name: "Agile Project Management and Tools for Product Managers",
    issuer: "Skillsoft",
    date: "Jan 2026",
    icon: Repeat,
    credentialId: "170874133",
    logoUrl: "https://example.com/skillsoft-logo.png",
  },
  {
    name: "Technical Product Management: Leadership & Stakeholder Management",
    issuer: "Skillsoft",
    date: "Dec 2025",
    icon: Presentation,
    credentialId: "170037637",
    logoUrl: "https://example.com/skillsoft-logo.png",
  },
  {
    name: "Lean Six Sigma Green Belt",
    issuer: "Henry Harvin Education",
    icon: Gauge,
    logoUrl: "https://example.com/henryharvin-logo.png",
  },
  {
    name: "Advanced Google Analytics",
    issuer: "Google Academy",
    icon: BarChart3,
    logoUrl: "https://example.com/google-academy-logo.png",
  },
  {
    name: "Design Thinking",
    issuer: "Atyaasaa Online",
    date: "Mar 2023",
    icon: Lightbulb,
    logoUrl: "https://example.com/atyaasaa-logo.png",
  },
];
