// Central configuration for external links and contact details.
export const BOOKING_URL = "https://calendly.com/director-jtasoftware/30min";
export const CALENDLY_CSS = "https://assets.calendly.com/assets/external/widget.css";
export const CALENDLY_JS = "https://assets.calendly.com/assets/external/widget.js";
export const CONSULTATION_ANCHOR = "#consultation";
export const LEXAVANT_URL = CONSULTATION_ANCHOR;
export const CONTACT_EMAIL = "director@jtasoftware.ai";
export const LINKEDIN_URL = "#";

export const JTA_LOCATIONS = [
  {
    key: "mumbai",
    city: "Mumbai",
    country: "India",
    hq: true,
    note: "Headquarters",
    addressLines: ["Marine Chambers", "Office No. 306", "New Marine Lines", "Mumbai – 400020, India"],
    lat: 19.076,
    lon: 72.8777,
    ariaLabel: "Mumbai, India, JTA Software Headquarters",
    tooltipAlign: "bottom" as const,
    pulseDelay: "0s",
    hitNudgeX: 0,
  },
  {
    key: "london",
    city: "London",
    country: "United Kingdom",
    hq: false,
    lat: 51.5074,
    lon: -0.1278,
    ariaLabel: "London, United Kingdom",
    tooltipAlign: "left" as const,
    pulseDelay: "0.85s",
    hitNudgeX: -28,
  },
  {
    key: "stuttgart",
    city: "Stuttgart",
    country: "Germany",
    hq: false,
    lat: 48.7758,
    lon: 9.1829,
    ariaLabel: "Stuttgart, Germany",
    tooltipAlign: "right" as const,
    pulseDelay: "1.7s",
    hitNudgeX: 28,
  },
] as const;

export const MAP_VIEW = { width: 1000, height: 500 } as const;

export function mapPoint(lon: number, lat: number) {
  return {
    x: ((lon + 180) / 360) * MAP_VIEW.width,
    y: ((90 - lat) / 180) * MAP_VIEW.height,
  };
}

export const NAV_ITEMS = [
  {
    key: "home",
    label: "Home",
    href: "/",
    children: [
      { label: "Overview", href: "/#hero" },
      { label: "Services", href: "/#services" },
      { label: "Solutions", href: "/#solutions" },
      { label: "Selected Work", href: "/#work" },
    ],
  },
  {
    key: "about",
    label: "About",
    href: "/aboutus",
    children: [
      { label: "About JTA", href: "/aboutus#about-jta" },
      { label: "What We Do", href: "/aboutus#what-we-do" },
      { label: "Founder", href: "/aboutus#founder" },
      { label: "Our Locations", href: "/aboutus#locations" },
    ],
  },
  {
    key: "research",
    label: "Research",
    href: "/research",
    children: [{ label: "Publications", href: "/research#publications" }],
  },
  {
    key: "case-studies",
    label: "Case Studies",
    href: "/case-studies",
    children: [
      { label: "AI in Practice", href: "/case-studies#ai-in-practice" },
      { label: "Customer Experience", href: "/case-studies#customer-experience" },
      { label: "Knowledge Systems", href: "/case-studies#knowledge-systems" },
      { label: "Product Innovation", href: "/case-studies#product-innovation" },
      { label: "Manufacturing AI", href: "/case-studies#manufacturing-ai" },
      { label: "Developer Productivity", href: "/case-studies#developer-productivity" },
    ],
  },
  {
    key: "networking",
    label: "Networking",
    href: "/networking",
    children: [
      { label: "Join Our Events", href: "/networking#join-our-events" },
      { label: "What Happens at JTA Events", href: "/networking#what-happens" },
      { label: "Upcoming Events", href: "/networking#upcoming-events" },
    ],
  },
  {
    key: "progress",
    label: "Progress",
    href: "/progress",
    children: [
      { label: "Ways to Work", href: "/progress#ways-to-work" },
      { label: "Our Process", href: "/progress#process" },
      { label: "Indicative Timelines", href: "/progress#timelines" },
      { label: "Experience Behind JTA", href: "/progress#experience" },
    ],
  },
] as const;

export const NAV_LINKS = NAV_ITEMS.map(({ label, href }) => ({ label, href }));

export const SECTION_IDS = [
  "hero",
  "spectrum",
  "services",
  "solutions",
  "who-we-build-for",
  "work",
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

export const HERO_TAGLINES = [
  {
    key: "jta",
    lines: [[{ text: "JUST THINK ", accent: false }, { text: "AHEAD", accent: true }]],
  },
  {
    key: "simple",
    lines: [
      [{ text: "Simple when it should be.", accent: false }],
      [{ text: "Powerful when it needs to be.", accent: true }],
    ],
  },
  {
    key: "problem",
    lines: [[{ text: "The problem is yours, ", accent: false }, { text: "solution is ours.", accent: true }]],
  },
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

export const CLIENT_EXAMPLES = [
  {
    key: "lexavant",
    name: "Lexavant",
    category: "BRANDING / WEB DEVELOPMENT",
    description:
      "Brand identity and web development designed to give a professional-services business a clear, credible and contemporary digital presence.",
    problem:
      "Lexavant needed a digital presence that matched the standard of its advisory work. The existing materials felt generic and did not give prospective clients a clear reason to trust the firm online.",
    solution:
      "We designed a new brand system and built a focused website — positioning, visual identity, and a site structured around services, credibility and enquiry.",
    result:
      "A live brand and website that presents Lexavant as a contemporary professional-services practice, with a single place for the firm to send inbound interest.",
    impact:
      "Clearer first impression for prospective clients, and internal materials that now follow one identity instead of improvised decks and pages.",
    cta: "View the Project",
    href: LEXAVANT_URL,
  },
  {
    key: "laddha",
    name: "Laddha Industries",
    category: "FINANCE / ACCOUNTING AUTOMATION",
    description:
      "A private operational system created to automate financial-data and accounting workflows and reduce dependence on repetitive manual processing.",
    problem:
      "Finance and accounting teams were assembling financial reports by hand from spreadsheets and source data — slow, repetitive, and easy to get inconsistent from cycle to cycle.",
    solution:
      "We built a private operational system that takes in the financial data, applies the required checks, and generates the reports automatically.",
    result:
      "Recurring financial reports are produced by the system instead of being rebuilt manually each cycle.",
    impact:
      "Less time spent compiling figures; the team reviews and acts on reports rather than assembling them.",
    cta: "Discuss a Private Automation",
    href: CONSULTATION_ANCHOR,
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
  {
    number: "01",
    title: "Consult",
    duration: "30 minutes",
    description: "Understand the business problem, users, constraints and intended outcome.",
  },
  {
    number: "02",
    title: "Define",
    duration: "1–3 business days",
    description: "Confirm scope, deliverables, responsibilities, price and delivery plan.",
  },
  {
    number: "03",
    title: "Design",
    duration: "2–7 business days",
    description: "Plan the interface, workflow, data requirements and technical architecture.",
  },
  {
    number: "04",
    title: "Build & Test",
    duration: "Depends on project type",
    description: "Develop, integrate, validate and refine the solution.",
  },
  {
    number: "05",
    title: "Launch",
    duration: "1–5 business days",
    description: "Deploy, document, hand over and establish post-launch support.",
  },
] as const;

export const PROJECT_RANGES = [
  { label: "Landing page", range: "3–5 working days" },
  { label: "Business website", range: "1–3 weeks" },
  { label: "Automation workflow", range: "2–6 weeks" },
  { label: "Custom web application", range: "4–10 weeks" },
  { label: "AI or data system", range: "6–12+ weeks" },
] as const;

export const PROJECT_RANGE_DISCLAIMER =
  "Indicative timelines only. Actual delivery time may vary with project size, integrations, data readiness and feedback cycles.";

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

export const ABOUT_PATH = "/aboutus";
export const RESEARCH_PATH = "/research";
export const PROGRESS_PATH = "/progress";
export const NETWORKING_PATH = "/networking";
export const CASE_STUDIES_PATH = "/case-studies";
export const COOKIE_POLICY_PATH = "/cookie-policy";

export const PROGRESS = {
  eyebrow: "01 / HOW WE WORK",
  heading: [{ text: "From a business problem to software that works.", accent: false }],
  intro:
    "We turn ideas, bottlenecks and manual workflows into practical digital products. Every engagement begins with clarity, moves through a structured build process, and ends with a solution your team can confidently use.",
  steps: [
    { key: "discover", label: "Discover" },
    { key: "define", label: "Define" },
    { key: "build", label: "Build" },
    { key: "launch", label: "Launch" },
  ],
  experience: {
    eyebrow: "04 / EXPERIENCE BEHIND JTA",
    title: "Research depth. Industry experience. Practical execution.",
    intro:
      "JTA Software is shaped by experience across applied AI, industrial engineering, research and cloud-based data systems.",
    cards: [
      {
        key: "industrial-ai",
        label: "Industrial AI",
        org: "Porsche Engineering",
        copy: "Applied machine learning, acoustic modelling and workflow development within real-world engineering constraints.",
      },
      {
        key: "research",
        label: "Research & Data Science",
        org: "RWTH Aachen University and NUS",
        copy: "Research experience across AI, time-series analysis, computer vision, signal processing and data-driven systems, supported by multiple publications.",
      },
      {
        key: "cloud",
        label: "Certified Cloud Expertise",
        org: "Microsoft Certified: Azure Data Scientist Associate",
        copy: "Validated expertise in building, training and deploying machine-learning solutions using Microsoft Azure.",
      },
    ],
  },
} as const;

export const ABOUT = {
  heading: [
    { text: "JUST THINK ", accent: false },
    { text: "AHEAD.", accent: true },
  ],
  intro:
    "JTA Software is an AI, automation and software-development company building practical digital products, from focused websites and web applications to AI systems, data workflows and business automation. We begin with the business problem, choose the simplest effective architecture and build with room to scale.",
  principles: [
    {
      title: "Clarity before complexity",
      copy: "We recommend the simplest solution capable of producing the required result.",
    },
    {
      title: "End-to-end ownership",
      copy: "We connect strategy, design, development, deployment and continued improvement.",
    },
    {
      title: "Research-led engineering",
      copy: "Our work draws on experience across applied AI, data science, signal processing, optimisation and production software.",
    },
    {
      title: "Built for continued use",
      copy: "Solutions are designed to remain understandable, maintainable and expandable after launch.",
    },
  ],
  whatWeDo: {
    eyebrow: "02 / WHAT WE DO",
    title: "We turn business problems into working technology.",
    lead: "JTA Software helps businesses replace fragmented tools, repetitive manual work and disconnected data with technology designed around how they actually operate. We begin by understanding the problem, then build the simplest effective solution, whether that is a focused website, a custom application, an automated workflow or an AI-powered system.",
    body: "Our work covers the full journey from strategy and design to development, integration, deployment and continued improvement.",
    items: [
      {
        title: "Build a stronger digital presence",
        copy: "We create brands, websites and digital experiences that help businesses launch, modernise and communicate with greater clarity.",
      },
      {
        title: "Automate repetitive workflows",
        copy: "We convert time-consuming processes, spreadsheets and manual hand-offs into dependable automated systems.",
      },
      {
        title: "Develop custom software",
        copy: "We build web applications, internal tools, dashboards and client platforms around specific operational requirements.",
      },
      {
        title: "Apply AI where it creates real value",
        copy: "We integrate AI into document processing, business data, manufacturing workflows, retrieval systems and decision-support tools.",
      },
      {
        title: "Connect and support systems",
        copy: "We bring together data, software and cloud services, then maintain and improve the solution as the business grows.",
      },
    ],
    close:
      "From a simple website to a connected AI system, the goal remains the same: practical technology that saves time, reduces unnecessary work and helps people make better decisions.",
  },
  founder: {
    eyebrow: "03 / FOUNDER",
    title: "Meet the Founder",
    name: "Janhavi Ajay Talhar",
    role: "Founder, JTA Software",
    photo: "/janhavi-talhar.jpg",
    alt: "Janhavi Ajay Talhar, Founder of JTA Software",
    bio: [
      "Janhavi Ajay Talhar founded JTA Software after completing her MSc in Data Analytics and Decision Science at RWTH Aachen University, Germany. The company began with a simple question: if AI can remove repetitive manual work, why should businesses wait to use it?",
      "We bring experience spanning machine-learning research at the National University of Singapore, applied AI and end-to-end engineering workflows at Porsche Engineering, and AI integration for manufacturing and industrial operations. Through JTA Software, we bring this research and industry experience together to build practical automation, intelligent workflows and software that help organisations work more efficiently.",
    ],
    statement:
      "AI is already changing how work gets done. JTA Software exists to help businesses join that change with solutions that are practical, useful and built around real problems.",
  },
  locations: {
    eyebrow: "04 / OUR LOCATIONS",
    title: "Connected across three cities.",
    copy: "JTA Software operates across India, the United Kingdom and Germany, combining local understanding with an international approach to technology.",
  },
} as const;

export const RESEARCH = {
  eyebrow: "01 / RESEARCH",
  heading: [{ text: "Research", accent: false }],
  intro:
    "Applied research shapes how we approach practical technology problems. Explore selected work by JTA Software’s founder across forecasting, geospatial intelligence, optimisation, cybersecurity and machine learning.",
  byline: "Publications by Janhavi Ajay Talhar, founder of JTA Software. These are independent academic papers, not company publications.",
  papers: [
    {
      key: "precipitation-forecasting",
      title: "Time Series Analysis and Forecasting of Precipitation (Rainfall) Data",
      venue: "ECS Transactions",
      year: 2022,
      description:
        "A comparative forecasting study using statistical analysis, SARIMAX and LSTM-based deep learning for precipitation data.",
      tags: ["Time Series", "Forecasting", "LSTM", "Climate Data"],
      href: "https://doi.org/10.1149/10701.1271ecst",
    },
    {
      key: "chlorophyll-oceans",
      title: "Mining of Heterogeneous Time Series Information for Predicting Chlorophyll Accumulation in Oceans",
      venue: "Sustainable Computing: Informatics and Systems",
      year: 2024,
      description:
        "Machine-learning analysis of heterogeneous temporal and geospatial information for predicting chlorophyll accumulation from ocean and satellite-derived data.",
      tags: ["Geospatial AI", "Remote Sensing", "Time Series", "Machine Learning"],
      href: "https://doi.org/10.1016/j.suscom.2024.100980",
    },
    {
      key: "pandemic-travel",
      title: "A Novel Method to Optimize Travel in Times of Pandemic Situations Similar to COVID",
      venue: "ISSRD International Conference Proceedings",
      year: 2022,
      description:
        "An optimisation approach for identifying travel routes with a lower threat index using pandemic indicators such as active cases, vaccination levels and deaths.",
      tags: ["Optimisation", "Routing", "Machine Learning", "Decision Support"],
      href: "https://digitalxplore.org/proceeding.php?pid=1230",
    },
    {
      key: "vit-security",
      title: "Information Security Analysis of VIT Vellore University",
      venue: "International Journal of Scientific Engineering and Applied Science",
      year: 2022,
      description:
        "A university-level information-security audit examining network security, organisational practices and areas for risk reduction.",
      tags: ["Cybersecurity", "Security Audit", "Risk Analysis", "NIST"],
      href: "https://ijseas.com/issue-archive-2/volume-8/issue5/",
    },
    {
      key: "car-transportation",
      title: "Car Transportation System Using Machine Learning",
      venue: "International Journal of All Research Education & Scientific Methods",
      year: 2023,
      description:
        "A machine-learning study of employee transportation preferences and the variables that influence whether commuters choose a car.",
      tags: ["Machine Learning", "Classification", "Mobility", "Predictive Analytics"],
      href: "https://www.ijaresm.com/car-transportation-system-using-machine-learning",
    },
    {
      key: "maharashtra-crops",
      title: "Advanced Intelligent Systems for Quantitative Analysis of Crop Production and Efficiency in Maharashtra",
      venue: "FMDB Transactions on Sustainable Computing Systems",
      year: 2024,
      description:
        "A quantitative study of crop production, temperature fluctuations and agricultural efficiency across Maharashtra.",
      tags: ["Agricultural AI", "Climate Analytics", "Data Visualisation", "Sustainability"],
      href: "https://doi.org/10.69888/FTSCS.2024.000192",
    },
  ],
} as const;

export const NETWORKING = {
  eyebrow: "NETWORKING EVENTS",
  title: "Join our events.",
  intro:
    "JTA Software brings together founders, researchers, engineers and industry professionals to explore how AI and emerging technologies are being applied in the real world. Our sessions focus on practical learning, honest implementation experiences and meaningful professional connections.",
  visualCaption: "Illustrative session layout. Platform marks are for design only and do not imply sponsorship or partnership.",
  formatsEyebrow: "01 / FORMATS",
  formatsTitle: "What happens at JTA events",
  formats: [
    {
      number: "01",
      title: "Implementation Workshops",
      copy: "Hands-on sessions exploring how AI agents, RAG systems, automation workflows and intelligent applications can move from an idea to a working implementation.",
    },
    {
      number: "02",
      title: "AI in Industry Roundtables",
      copy: "Focused conversations with professionals examining how AI and technology have changed a process, product or decision-making workflow inside their organisation.",
    },
    {
      number: "03",
      title: "Founder and Builder Sessions",
      copy: "Practical discussions for founders and technical teams working through product strategy, architecture, AI integration and responsible scaling.",
    },
    {
      number: "04",
      title: "Applied Case Study Discussions",
      copy: "Clear breakdowns of real implementations—the original problem, the technology selected, how it was integrated and the measurable lessons that followed.",
    },
  ],
  exchangeEyebrow: "02 / APPROACH",
  exchangeTitle: "Designed for practical exchange.",
  exchangeCopy:
    "These are small, focused sessions created for people who want to understand what actually works. Expect technical demonstrations, implementation lessons, open questions and opportunities to meet others building with AI.",
  topics: [
    "AI Agents",
    "Agentic Workflows",
    "RAG",
    "Workflow Automation",
    "AI in Manufacturing",
    "Computer Vision",
    "AI Product Development",
    "Applied Research",
  ],
  upcomingEyebrow: "03 / UPCOMING",
  upcomingTitle: "New events coming up.",
  upcomingCopy:
    "We are preparing our next series of workshops, roundtables and practical AI sessions. Event dates and registration details will be announced here soon.",
} as const;

export const COOKIE_CONSENT = {
  bannerTitle: "Cookie preferences",
  bannerCopy:
    "We use necessary cookies to run this site. Optional cookies stay off until you choose them. Functional cookies enable the Calendly booking widget. Analytics cookies are reserved for measurement scripts — none are installed today.",
  acceptAll: "Accept All",
  rejectOptional: "Reject Optional",
  manageSettings: "Manage Settings",
  savePreferences: "Save Preferences",
  closeSettings: "Close settings",
  policyLink: "Cookie Policy",
  settingsLink: "Cookie Settings",
  necessaryTitle: "Necessary",
  necessaryCopy:
    "Required for core site behaviour such as remembering your theme, storing these cookie choices, and keeping pages working. These cannot be switched off.",
  functionalTitle: "Functional",
  functionalCopy:
    "Enables third-party functionality, including the embedded Calendly booking widget used by Book a Consultation.",
  analyticsTitle: "Analytics",
  analyticsCopy:
    "Would allow optional measurement scripts if they are added later. No analytics service is installed on this site at present.",
  alwaysOn: "Always on",
  calendlyTitle: "Functional cookies needed",
  calendlyCopy:
    "The Calendly booking widget uses functional cookies. Enable them to open the scheduler here, or cancel to stay on this page.",
  enableContinue: "Enable and Continue",
  cancel: "Cancel",
} as const;

export const COOKIE_POLICY = {
  eyebrow: "01 / COOKIE POLICY",
  title: "How cookies are used on this site.",
  intro:
    "This page explains the cookie categories used by the JTA Software website, why each exists, and how you can change your choices. It is an informational description of current site behaviour, not a legal certification or a guarantee of regulatory compliance.",
  changeCopy:
    "You can review, change or withdraw optional consent at any time through Cookie Settings in the footer. Your selection is stored in your browser so the banner does not return on every visit.",
  thirdPartyCopy:
    "If you enable Functional cookies, third-party services such as Calendly may set their own cookies and process data under their own policies. JTA Software does not control those third-party cookies.",
  categories: [
    {
      key: "necessary",
      title: "Necessary",
      copy: "These cookies (and similar local storage) keep the site usable. They remember your light or dark theme and store the cookie preferences you have already given. The site cannot function as intended without them, so they are always on.",
    },
    {
      key: "functional",
      title: "Functional",
      copy: "Functional cookies enable optional third-party features. On this site they control the Calendly scheduling widget used by Book a Consultation. They stay off until you accept all cookies, enable Functional cookies in settings, or choose Enable and Continue when booking. Calendly scripts load only after this consent is given.",
    },
    {
      key: "analytics",
      title: "Analytics",
      copy: "This category is reserved for optional measurement scripts. No analytics service is installed today, and turning this category on does not add one. If analytics is introduced later, it would load only with this consent.",
    },
  ],
} as const;

export const CASE_STUDIES = {
  eyebrow: "CASE STUDIES / AI IN PRACTICE",
  heading: "How AI creates measurable change.",
  intro:
    "A research-led collection of real-world AI implementations across customer service, financial services, life sciences, education, manufacturing and software engineering. Each case study examines the original challenge, the system that was built, the publicly disclosed technology and the resulting business impact.",
  disclosure:
    "These independent industry examples are presented for learning and analysis. The organisations featured are not JTA Software clients unless explicitly stated otherwise.",
  closeHeading: "What could AI change in your organisation?",
  closeCopy:
    "The strongest AI implementations begin with a clear operational problem, reliable information and a realistic integration plan. JTA Software helps businesses identify where AI can create practical value and build the systems needed to deliver it.",
  cases: [
    {
      id: "customer-experience",
      number: "01",
      company: "Klarna",
      industry: "Financial technology and e-commerce",
      useCase: "AI customer-service assistant",
      impact: "Resolution time reduced from 11 minutes to under 2 minutes",
      challenge:
        "Klarna needed to provide fast, consistent and multilingual customer support across a large international customer base while managing repetitive enquiries at scale.",
      builtLabel: "What they built",
      built:
        "An AI assistant capable of supporting customer-service conversations and helping with tasks such as refunds, returns and payment-related enquiries.",
      technology:
        "OpenAI-powered conversational AI integrated into Klarna’s customer-service operations.",
      techTags: ["OpenAI", "Conversational AI"],
      how:
        "The assistant interprets customer questions, provides relevant responses and supports common service workflows across multiple languages and markets.",
      businessImpact:
        "Klarna reported that the assistant handled 2.3 million conversations in its first month, representing two-thirds of its customer-service chats. Repeat enquiries fell by 25%, and average resolution time decreased from 11 minutes to under 2 minutes.",
      demonstrates:
        "Customer-service AI can create meaningful operational value when it is connected to real business workflows rather than functioning as a standalone chatbot.",
      sourceLabel: "OpenAI — Klarna",
      source: "https://openai.com/index/klarna/",
    },
    {
      id: "knowledge-systems",
      number: "02",
      company: "Morgan Stanley",
      industry: "Financial services",
      useCase: "Secure knowledge retrieval and meeting intelligence",
      impact: "More than 98% adoption among adviser teams",
      challenge:
        "Financial advisers needed a faster way to retrieve reliable information from a large internal knowledge base while maintaining strong quality, privacy and compliance controls.",
      builtLabel: "What they built",
      built:
        "AI @ Morgan Stanley Assistant for internal knowledge retrieval and AI @ Morgan Stanley Debrief for producing meeting notes, action items and draft follow-ups.",
      technology:
        "GPT-4, retrieval across approximately 100,000 documents, Whisper, evaluation pipelines, Zoom-recording workflows and CRM integration.",
      techTags: ["GPT-4", "Retrieval", "Whisper", "Evaluation pipelines", "Zoom", "CRM"],
      how: "The Assistant retrieves answers from approved internal material. Debrief processes meeting recordings with client consent, prepares structured outputs and sends draft information into existing adviser workflows for human review.",
      businessImpact:
        "More than 98% of adviser teams reportedly adopted the tools. Access to relevant documents increased from 20% to 80%, while certain client follow-ups that previously took days could be completed within hours.",
      demonstrates:
        "RAG systems in regulated industries require trusted source material, repeatable evaluations, privacy controls and human approval—not only a capable language model.",
      sourceLabel: "OpenAI — Morgan Stanley",
      source: "https://openai.com/index/morgan-stanley/",
    },
    {
      id: "ai-in-practice",
      number: "03",
      company: "Moderna",
      industry: "Life sciences",
      useCase: "Company-wide AI workflow platform",
      impact: "750 custom GPTs created within two months",
      challenge:
        "Moderna wanted to increase employee capacity across research, clinical development, legal, manufacturing and corporate operations without treating AI as an isolated experiment.",
      builtLabel: "What they built",
      built:
        "An internal AI environment beginning with mChat and expanding into ChatGPT Enterprise and specialised GPTs such as Dose ID, Contract Companion and Policy Bot.",
      technology: "OpenAI API, mChat, ChatGPT Enterprise, custom GPTs and advanced data-analysis functionality.",
      techTags: ["OpenAI API", "mChat", "ChatGPT Enterprise", "Custom GPTs"],
      how: "Teams create task-specific assistants for analysing clinical information, summarising contracts, retrieving internal policies and translating technical information for different audiences. High-impact outputs remain subject to human review.",
      businessImpact:
        "More than 80% of employees adopted mChat. Within two months of the ChatGPT Enterprise rollout, employees had created 750 GPTs, and 40% of weekly active users had built their own GPT.",
      demonstrates:
        "Enterprise AI adoption depends as much on training, change management and employee ownership as it does on model capability.",
      sourceLabel: "OpenAI — Moderna",
      source: "https://openai.com/index/moderna/",
    },
    {
      id: "product-innovation",
      number: "04",
      company: "Duolingo",
      industry: "Education technology",
      useCase: "Generative AI inside a consumer learning product",
      impact: "AI became part of a premium product experience",
      challenge:
        "Language learners needed more opportunities to practise realistic conversations and receive contextual feedback without requiring a live tutor for every interaction.",
      builtLabel: "What they built",
      built: "Duolingo Max features including AI-powered Roleplay and conversational learning experiences.",
      technology:
        "GPT-4, guided scenarios, personalised feedback, human curriculum review and user-reporting mechanisms.",
      techTags: ["GPT-4", "Guided scenarios", "Curriculum review"],
      how: "Learners interact with AI characters in guided real-world situations. The system responds dynamically and provides feedback on accuracy and complexity, while curriculum experts design scenarios and review generated content.",
      businessImpact:
        "Duolingo turned generative AI into a customer-facing premium feature rather than limiting it to internal productivity. The experience is available across multiple languages and markets.",
      demonstrates:
        "AI can become part of the product itself when it is constrained by good experience design, domain expertise and continuous human evaluation.",
      sourceLabel: "Duolingo Blog — Duolingo Max",
      source: "https://blog.duolingo.com/duolingo-max/",
    },
    {
      id: "manufacturing-ai",
      number: "05",
      company: "Audi",
      industry: "Automotive manufacturing",
      useCase: "AI-based weld quality control",
      impact: "Approximately 1.5 million welds analysed per shift",
      challenge:
        "Traditional manual ultrasound checks examined only a sample of the thousands of spot welds used in vehicle production.",
      builtLabel: "What they built",
      built:
        "An AI quality-control system that analyses manufacturing data from resistance spot-welding operations and highlights possible anomalies for employee review.",
      technology:
        "An AI anomaly-detection and production-quality pipeline. The complete technical infrastructure has not been publicly disclosed.",
      techTags: ["Anomaly detection", "Production quality"],
      how: "The system evaluates weld information at production scale and directs quality specialists towards possible anomalies requiring closer inspection.",
      businessImpact:
        "Audi reported analysing approximately 1.5 million spot welds across 300 vehicles per shift at its Neckarsulm site, allowing employees to focus their attention on potential anomalies.",
      demonstrates:
        "Manufacturing AI is especially valuable when it expands inspection coverage and helps specialists concentrate on the cases most likely to require expert judgement.",
      sourceLabel: "Audi — weld quality control",
      source:
        "https://www.audi.com/en/press-releases/audi-begins-roll-out-of-artificial-intelligence-for-quality-control-of-spot-welds-15443",
    },
    {
      id: "developer-productivity",
      number: "06",
      company: "Accenture and GitHub Copilot",
      industry: "Software engineering",
      useCase: "AI-assisted development",
      impact: "84% increase in successful builds during the study",
      challenge:
        "Development teams spend significant time on repetitive code, information searches and routine implementation work that interrupts focus.",
      builtLabel: "What they used",
      built: "GitHub Copilot as an AI coding assistant inside normal software-development workflows.",
      technology: "GitHub Copilot, developer IDE workflows, pull-request activity and CI/build telemetry.",
      techTags: ["GitHub Copilot", "IDE workflows", "Pull requests", "CI telemetry"],
      how: "Copilot suggests code in the development environment while developers remain responsible for reviewing, testing and approving what enters the codebase.",
      businessImpact:
        "GitHub’s Accenture study reported an 8.69% increase in pull requests, a 15% increase in pull-request merge rate and an 84% increase in successful builds among participating developers.",
      demonstrates:
        "AI coding tools create the most useful business evidence when their effect is measured through delivery and quality indicators rather than the volume of generated code alone.",
      sourceLabel: "GitHub Blog — Copilot at Accenture",
      source:
        "https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-in-the-enterprise-with-accenture/",
    },
  ],
} as const;
