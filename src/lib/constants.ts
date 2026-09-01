// Central configuration for external links and contact details.
// Swap BOOKING_URL / LEXAVANT_URL for real destinations when available —
// every CTA in the site already falls back to the on-page consultation
// section if these are left as "#consultation".
export const BOOKING_URL = "#consultation";
export const LEXAVANT_URL = BOOKING_URL;
export const CONTACT_EMAIL = "ja.talhar@lexavant.com";
export const LINKEDIN_URL = "#";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Ways to Work", href: "#ways-to-work" },
] as const;

export const SECTION_IDS = [
  "hero",
  "spectrum",
  "services",
  "solutions",
  "who-we-build-for",
  "work",
  "ways-to-work",
  "process",
  "experience",
  "consultation",
] as const;

export const INPUT_LINES = [
  { key: "websites", label: "Websites" },
  { key: "web-apps", label: "Web Applications" },
  { key: "automation", label: "Automation" },
  { key: "ai-data", label: "AI & Data" },
  { key: "cloud", label: "Cloud Systems" },
] as const;

export const ROTATING_LINES = [
  "Launch a website.",
  "Automate an operation.",
  "Build an AI product.",
  "Connect your business systems.",
] as const;

export const SPECTRUM_STAGES = [
  {
    key: "static",
    label: "Static Website",
    example: "A focused one-page launch — brand, copy and a clear call to action, live in days.",
  },
  {
    key: "business",
    label: "Business Website",
    example: "A multi-page site with content structure, SEO foundations and a CMS your team can run.",
  },
  {
    key: "webapp",
    label: "Web Application",
    example: "A customer portal or internal dashboard with authentication, data and real workflows.",
  },
  {
    key: "automation",
    label: "Automation",
    example: "Manual hand-offs replaced with dependable, monitored automated processes.",
  },
  {
    key: "ai",
    label: "AI System",
    example: "A production AI system — retrieval, agents or document intelligence — built for daily use.",
  },
] as const;

export type ServiceModule = {
  number: string;
  key: string;
  title: string;
  summary: string;
  capabilities: string[];
  glyph: "code" | "app" | "automation" | "ai" | "cloud";
};

export const SERVICES: ServiceModule[] = [
  {
    number: "01",
    key: "websites",
    title: "Websites & Brand Launches",
    summary:
      "Professional websites for businesses that need to launch, modernise or establish a stronger digital presence.",
    capabilities: [
      "Brand direction and digital identity",
      "Landing pages and static websites",
      "Responsive business websites",
      "Domain, hosting and deployment",
      "Content structure and launch support",
      "Maintenance and improvements",
    ],
    glyph: "code",
  },
  {
    number: "02",
    key: "web-apps",
    title: "Custom Web Applications",
    summary: "Software designed around the way your business and customers actually work.",
    capabilities: [
      "Customer and member portals",
      "Internal dashboards",
      "Admin and operations systems",
      "Booking and workflow platforms",
      "Authentication and databases",
      "Custom APIs and integrations",
    ],
    glyph: "app",
  },
  {
    number: "03",
    key: "automation",
    title: "Business Process Automation",
    summary:
      "Replace repetitive work, disconnected spreadsheets and manual hand-offs with dependable automated workflows.",
    capabilities: [
      "Finance and accounting workflows",
      "Document and data processing",
      "Automated reports and notifications",
      "CRM and operational integrations",
      "Approval and compliance workflows",
      "Internal AI assistants",
    ],
    glyph: "automation",
  },
  {
    number: "04",
    key: "ai-data",
    title: "AI & Data Solutions",
    summary: "Practical AI systems designed for real business use — not demonstrations that never reach production.",
    capabilities: [
      "AI assistants and agents",
      "Document intelligence",
      "Semantic and multimodal search",
      "Retrieval-augmented generation",
      "Computer vision",
      "Forecasting and data pipelines",
    ],
    glyph: "ai",
  },
  {
    number: "05",
    key: "cloud",
    title: "Cloud, Integration & Support",
    summary: "Connect, deploy and maintain the systems behind your business.",
    capabilities: [
      "Microsoft Azure deployments",
      "API and database architecture",
      "Third-party system integrations",
      "Monitoring and technical maintenance",
      "Performance optimisation",
      "Continuous development support",
    ],
    glyph: "cloud",
  },
];

export const USE_CASES = [
  {
    key: "launch",
    problem: "We need to launch online.",
    response:
      "JTA can design and build a focused website — from a single launch page to a full business site — and deploy it properly, with a clear structure for what comes next.",
    cta: "Discuss This Launch",
  },
  {
    key: "repeat",
    problem: "Our team repeats this task every day.",
    response:
      "JTA can map the workflow, connect the relevant data and tools, automate repetitive actions, and build a dashboard for the decisions that still require people.",
    cta: "Discuss This Workflow",
  },
  {
    key: "scattered",
    problem: "Our data is scattered across multiple systems.",
    response:
      "JTA can connect your systems through APIs and integrations, centralise the data that matters, and build the reporting or automation that depends on it.",
    cta: "Discuss This System",
  },
  {
    key: "experience",
    problem: "Customers need a better digital experience.",
    response:
      "JTA can design and build a customer-facing portal, booking flow or web application shaped around how your customers actually move through your service.",
    cta: "Discuss This Experience",
  },
  {
    key: "ai-idea",
    problem: "We have an AI idea but need help making it real.",
    response:
      "JTA can scope the idea, choose the right approach — assistant, retrieval, vision or forecasting — and build a version that runs in production, not just a demo.",
    cta: "Discuss This Idea",
  },
] as const;

export const INDUSTRIES = [
  "Legal and professional services",
  "Manufacturing and industrial operations",
  "Finance and administrative teams",
  "Startups and new ventures",
  "Established businesses modernising their systems",
] as const;

export const PROJECTS = [
  {
    key: "aftersight",
    name: "Aftersight",
    description:
      "An image-first search system that makes photo libraries searchable by meaning, visible text and metadata — not only filenames.",
    href: "https://hiteshgoyal.me/projects/?slug=media-search-engine",
    tags: ["Computer Vision", "Semantic Search", "Multimodal"],
  },
  {
    key: "flodoro",
    name: "Flodoro",
    description:
      "A refined local-first productivity workspace combining timers, tasks, history and personal music without requiring an account or backend.",
    href: "https://hiteshgoyal.me/flodoro/",
    tags: ["Web Application", "Local-first", "Product Design"],
  },
  {
    key: "lazyresume",
    name: "LazyResume",
    description:
      "A document-intelligence workflow that converts an existing resume into structured information and regenerates consistent, reusable output.",
    href: "https://hiteshgoyal.me/projects/?slug=lazy-resume",
    tags: ["Document Intelligence", "AI Pipeline"],
  },
] as const;

export const CLIENT_EXAMPLES = [
  {
    key: "lexavant",
    name: "Lexavant",
    category: "BRANDING / WEB DEVELOPMENT",
    description:
      "Brand identity and web development designed to give a professional-services business a clear, credible and contemporary digital presence.",
    cta: "View the Project",
    href: LEXAVANT_URL,
  },
  {
    key: "laddha",
    name: "Laddha Industries",
    category: "FINANCE / ACCOUNTING AUTOMATION",
    description:
      "A private operational system created to automate financial-data and accounting workflows and reduce dependence on repetitive manual processing.",
    cta: "Discuss a Private Automation",
    href: BOOKING_URL,
  },
] as const;

export const WAYS_TO_WORK = [
  {
    key: "fast-launch",
    title: "Fast Launch",
    description: "For landing pages, static websites, portfolio sites and straightforward business launches.",
  },
  {
    key: "fixed-scope",
    title: "Fixed-Scope Project",
    description: "For clearly defined websites, applications, integrations and automation projects.",
  },
  {
    key: "membership",
    title: "Continuous Membership",
    description:
      "For businesses that need ongoing design, development, maintenance and technical improvements without hiring a full internal team.",
  },
  {
    key: "custom-systems",
    title: "Custom Systems",
    description: "For AI, data and automation projects that require discovery, architecture and phased development.",
  },
] as const;

export const PROCESS_STEPS = [
  { number: "01", title: "Consult", description: "Understand the business need and intended outcome." },
  { number: "02", title: "Define", description: "Agree on scope, timeline, responsibilities and cost." },
  { number: "03", title: "Design", description: "Plan the experience, workflow and technical approach." },
  { number: "04", title: "Build", description: "Develop, integrate and test the solution." },
  { number: "05", title: "Launch", description: "Deploy, document and support it after release." },
] as const;

export const PROJECT_TYPES = [
  "Website",
  "Web Application",
  "Automation",
  "AI System",
  "Cloud / Integration",
  "Not sure yet",
] as const;

export const TIMELINES = ["ASAP", "1–4 weeks", "1–3 months", "3+ months", "Flexible"] as const;

export const BUDGET_RANGES = [
  "Under $2,000",
  "$2,000 – $10,000",
  "$10,000 – $30,000",
  "$30,000+",
  "Not sure yet",
] as const;
