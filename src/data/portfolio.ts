export type ProjectStatus =
  | "Live"
  | "Experiment"
  | "In Development / Prototype";

export interface SelectedProject {
  id: string;
  index: string;
  name: string;
  category: string;
  role: string;
  status: ProjectStatus;
  tagline: string;
  summary: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: string;
  tech: string[];
  ctaLabel?: string;
}

export interface ExperimentProject {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  liveUrl?: string;
  githubUrl: string;
  screenshot?: string;
  tech: string[];
}

export interface PublicTheme {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Database" | "AI" | "Web3" | "Tools";
  items: string[];
}

export interface WorkStep {
  step: string;
  title: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Sujal Garg",
  handle: "@sujal_twt",
  role: "Independent Product Builder",
  subRoles: [
    "Independent Product Builder",
    "Full-Stack Developer",
    "AI Automation Engineer",
  ],
  location: "India",
  email: "sujallgarg@gmail.com",
  portfolioUrl: "https://sujalgarg.vercel.app",
  socials: {
    x: "https://x.com/sujal_twt",
    github: "https://github.com/sujallgarg",
    linkedin: "https://www.linkedin.com/in/sujal-garg-b2a820373/",
  },
  headline:
    "I design and ship AI-native products, developer tools, and interactive web experiences.",
  intro:
    "Independent builder based in India. I take ideas from zero to live product—combining full-stack engineering, multi-agent AI systems, and crisp editorial interfaces.",
} as const;

export const SELECTED_WORK: SelectedProject[] = [
  {
    id: "scenara",
    index: "01",
    name: "Scenara",
    category: "AI / SaaS / Multi-agent simulation",
    role: "Founder / Product Developer",
    status: "Live",
    tagline:
      "Multi-agent market and startup simulation platform with 15–100 AI personas debating across rounds.",
    summary:
      "Scenara lets founders and product teams stress-test ideas, pricing, and positioning against autonomous AI personas that debate, react, and surface blind spots before launch.",
    highlights: [
      "Multi-round autonomous agent simulation with 15–100 distinct AI personas",
      "Real-time force-directed graph visualization and structured synthesis",
      "Full-stack SaaS architecture with PostgreSQL, Prisma, and Gemini",
    ],
    liveUrl: "https://scenara.is-a.si",
    githubUrl: "https://github.com/sujallgarg/scenara",
    screenshot: "/screenshots/scenara.png",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "AI agents",
      "Gemini",
      "Python",
      "Render",
      "Vercel",
    ],
    ctaLabel: "Explore Scenara",
  },
  {
    id: "voxflow",
    index: "02",
    name: "VoxFlow",
    category: "AI / Voice Intelligence",
    role: "Founder / Full-Stack Developer",
    status: "Live",
    tagline:
      "Multilingual AI voice typing and meeting intelligence built for speed across the web.",
    summary:
      "VoxFlow turns natural speech into clean, structured text and actionable meeting summaries with low-latency inference and browser-first ergonomics.",
    highlights: [
      "Low-latency speech processing powered by Groq",
      "Fastify backend paired with React and browser extension APIs",
      "Multilingual voice capture and concise meeting summaries",
    ],
    liveUrl: "https://voxflow-one.vercel.app",
    githubUrl: "https://github.com/sujallgarg/voxflow",
    screenshot: "/screenshots/voxflow.png",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Fastify",
      "browser extension APIs",
      "Groq",
      "speech processing",
    ],
    ctaLabel: "Explore VoxFlow",
  },
  {
    id: "cognify",
    index: "03",
    name: "Cognify",
    category: "AI / Competitor Intelligence",
    role: "Product Developer",
    status: "Experiment",
    tagline:
      "AI-powered competitor intelligence workflow for tracking product shifts and market positioning.",
    summary:
      "Built to automate competitive research by aggregating product updates, messaging changes, and strategic signals into structured briefs.",
    highlights: [
      "Automated competitor signal extraction and synthesis",
      "Full-stack Next.js and Node.js pipeline backed by PostgreSQL",
      "Early product experiment archived after initial prototyping",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AI"],
  },
  {
    id: "roast-arena",
    index: "04",
    name: "Roast Arena",
    category: "Social / Community Product",
    role: "Founder / Product Builder",
    status: "In Development / Prototype",
    tagline:
      "1v1 viral brand battle platform with live voting, B2B dashboards, and AI roast assistants.",
    summary:
      "An interactive arena where brands and products go head-to-head in community-voted matchups, pairing real-time engagement with AI-assisted wit.",
    highlights: [
      "1v1 matchup engine with live community voting",
      "AI roast assistants and dedicated B2B analytics dashboards",
      "Modern stack with Next.js, Prisma, Framer Motion, Zustand, and TanStack Query",
    ],
    githubUrl: "https://github.com/sujallgarg/roast-arena",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "TanStack Query",
    ],
    ctaLabel: "View Source",
  },
  {
    id: "zentower",
    index: "05",
    name: "ZenTower",
    category: "Browser Game",
    role: "Solo Developer",
    status: "Live",
    tagline:
      "Physics-driven tower stacking game with daily global leaderboards and block sponsorship.",
    summary:
      "A tactile, minimalist browser game combining Matter.js rigid-body physics with competitive daily leaderboards and persistent global scores.",
    highlights: [
      "Real-time 2D physics simulation using Matter.js",
      "Daily global leaderboard and persistence via Supabase",
      "Clean, responsive canvas gameplay playable directly in the browser",
    ],
    liveUrl: "https://zentower.vercel.app",
    githubUrl: "https://github.com/sujallgarg/zentower",
    screenshot: "/screenshots/zentower.png",
    tech: ["React", "TypeScript", "Tailwind CSS", "Matter.js", "Supabase"],
    ctaLabel: "Play ZenTower",
  },
];

export const ADDITIONAL_EXPERIMENTS: ExperimentProject[] = [
  {
    id: "autonomops",
    name: "AutonomOps",
    category: "AI Automation",
    status: "Live",
    summary:
      "Autonomous front-office AI agent for local service businesses with scheduling and Stripe workflows.",
    liveUrl: "https://autonom-ops.vercel.app",
    githubUrl: "https://github.com/sujallgarg/AutonomOps",
    screenshot: "/screenshots/autonomops.png",
    tech: ["Next.js", "TypeScript", "Gemini", "Stripe", "PostgreSQL"],
  },
  {
    id: "mahqee",
    name: "Mahqee",
    category: "Web Product",
    status: "Live",
    summary:
      "Production web platform designed and shipped with custom full-stack architecture.",
    liveUrl: "https://mahqee.com",
    githubUrl: "https://github.com/sujallgarg/mahqee",
    screenshot: "/screenshots/mahqee.png",
    tech: ["React", "TypeScript", "Full-Stack"],
  },
  {
    id: "universal-cred",
    name: "Universal Cred",
    category: "Web3 / Identity",
    status: "Live",
    summary:
      "Portable credentialing and verifiable reputation experiment on the web.",
    liveUrl: "https://universal-cred.vercel.app",
    githubUrl: "https://github.com/sujallgarg/universal-cred",
    tech: ["Next.js", "TypeScript", "Web3"],
  },
  {
    id: "onchainaura",
    name: "OnchainAura",
    category: "Web3 / Analytics",
    status: "Live",
    summary:
      "On-chain identity and wallet aura visualization built for fast exploration.",
    liveUrl: "https://onchainaura.vercel.app",
    githubUrl: "https://github.com/sujallgarg/onchainaura",
    tech: ["React", "TypeScript", "Web3"],
  },
  {
    id: "ai-os",
    name: "AI OS",
    category: "AI Systems",
    status: "Experiment",
    summary:
      "TypeScript exploration into agentic operating system primitives and tool orchestration.",
    githubUrl: "https://github.com/sujallgarg/ai-os",
    tech: ["TypeScript", "AI Agents"],
  },
];

export const BUILDING_IN_PUBLIC: PublicTheme[] = [
  {
    id: "experiments",
    label: "01 / Experiments",
    title: "Experiments",
    description:
      "Shipping small, focused prototypes quickly to test whether an AI workflow or product mechanic actually solves a real problem.",
  },
  {
    id: "lessons",
    label: "02 / Lessons",
    title: "Lessons",
    description:
      "Documenting what breaks in production—from multi-agent latency and prompt reliability to database bottlenecks and onboarding friction.",
  },
  {
    id: "progress",
    label: "03 / Progress",
    title: "Progress",
    description:
      "Sharing transparent build logs, architecture decisions, and weekly iteration notes openly on X and GitHub.",
  },
];

export const ABOUT_COPY = {
  heading: "Builder first, engineer by craft.",
  paragraphs: [
    "I'm Sujal Garg, an independent product builder and full-stack developer based in India. I specialize in turning ambiguous ideas into shipped software—especially where applied AI, automation, and crisp user interfaces intersect.",
    "Whether it's orchestrating 100-persona simulations in Scenara, wiring sub-second voice intelligence in VoxFlow, or tuning rigid-body physics in ZenTower, I care deeply about speed, clarity, and products that feel effortless to use.",
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Fastify", "Python", "REST APIs", "Browser Extension APIs"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "Prisma", "Supabase"],
  },
  {
    category: "AI",
    items: [
      "Multi-Agent Systems",
      "Gemini",
      "Groq",
      "Speech Processing",
      "AI Automation",
    ],
  },
  {
    category: "Web3",
    items: ["On-chain Identity", "Verifiable Credentials", "Wallet Integrations"],
  },
  {
    category: "Tools",
    items: ["Git", "Vercel", "Render", "Matter.js", "Turborepo", "pnpm"],
  },
];

export const HOW_I_WORK: WorkStep[] = [
  {
    step: "01",
    title: "Explore",
    description:
      "Deconstruct the problem, map the user's real friction, and validate the core interaction before writing heavy infrastructure.",
  },
  {
    step: "02",
    title: "Build",
    description:
      "Architect a clean, end-to-end vertical slice—database, API, AI pipeline, and editorial UI—without unnecessary bloat.",
  },
  {
    step: "03",
    title: "Launch",
    description:
      "Deploy to production early, put it in front of real users, and observe how people actually use what was built.",
  },
  {
    step: "04",
    title: "Improve",
    description:
      "Tighten latency, refine edge cases, and iterate relentlessly based on real usage and feedback.",
  },
];

export const CONTACT_INFO = {
  heading: "Let's build something sharp.",
  description:
    "Open to product collaborations, AI automation consulting, and ambitious full-stack engineering roles.",
  email: PERSONAL_INFO.email,
  location: PERSONAL_INFO.location,
  x: PERSONAL_INFO.socials.x,
  github: PERSONAL_INFO.socials.github,
  linkedin: PERSONAL_INFO.socials.linkedin,
} as const;
