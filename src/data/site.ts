export const SITE = {
  name: "Sujal Garg",
  email: "sujallgarg@gmail.com",
  socials: {
    x: { label: "X / Twitter", handle: "@sujal_twt", href: "https://x.com/sujal_twt" },
    github: { label: "GitHub", handle: "/sujallgarg", href: "https://github.com/sujallgarg" },
    linkedin: {
      label: "LinkedIn",
      handle: "/in/sujal-garg",
      href: "https://www.linkedin.com/in/sujal-garg-b2a820373/",
    },
  },
};

export type ProjectId = "scenara" | "voxflow" | "cognify" | "roast-arena" | "zentower";

export type Project = {
  id: ProjectId;
  name: string;
  status: string;
  statusColor: string;
  description: string;
  tags: string[];
  url: string;
  live?: { label: string; href: string };
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "scenara",
    name: "Scenara",
    status: "Live · AI / SaaS · 2025",
    statusColor: "var(--mint)",
    description:
      "A market simulator where 15–100 AI personas debate your startup idea over three rounds, so you find the blind spots before you build.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Gemini", "Python"],
    url: "scenara.is-a.si",
    live: { label: "Explore ↗", href: "https://scenara.is-a.si" },
    github: "https://github.com/sujallgarg/scenara",
  },
  {
    id: "voxflow",
    name: "VoxFlow",
    status: "Live · Voice AI · 2025",
    statusColor: "var(--mint)",
    description:
      "Speak in any language and get polished text and meeting notes in under a second, right in your browser.",
    tags: ["React", "Fastify", "Groq", "Extension APIs"],
    url: "voxflow-one.vercel.app",
    live: { label: "Explore ↗", href: "https://voxflow-one.vercel.app" },
    github: "https://github.com/sujallgarg/voxflow",
  },
  {
    id: "cognify",
    name: "Cognify",
    status: "Archived · Intelligence · 2024",
    statusColor: "var(--dim)",
    description:
      "Watches competitors' pricing, positioning and changelogs, then turns every shift into a structured brief.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "AI"],
    url: "cognify.internal / monitor",
  },
  {
    id: "roast-arena",
    name: "Roast Arena",
    status: "In development · Social",
    statusColor: "var(--gold)",
    description:
      "1v1 brand battles judged by live community votes, with AI roast assistants and B2B analytics.",
    tags: ["Next.js", "Zustand", "Framer Motion", "TanStack"],
    url: "roast-arena.app / matchup",
    github: "https://github.com/sujallgarg/roast-arena",
  },
  {
    id: "zentower",
    name: "ZenTower",
    status: "Live · Browser game",
    statusColor: "var(--mint)",
    description:
      "A calm, tactile tower-stacking game with real rigid-body physics and a daily global leaderboard.",
    tags: ["React", "Matter.js", "Supabase"],
    url: "zentower.vercel.app",
    live: { label: "Play ↗", href: "https://zentower.vercel.app" },
    github: "https://github.com/sujallgarg/zentower",
  },
];

export const LAB = [
  {
    name: "AutonomOps",
    description: "An AI front desk that books, reminds and takes payment.",
    category: "AI automation",
    color: "#f2c14e",
    href: "https://autonom-ops.vercel.app",
  },
  {
    name: "Mahqee",
    description: "A production web platform with a custom full-stack architecture.",
    category: "Web product",
    color: "#ff5a1f",
    href: "https://mahqee.com",
  },
  {
    name: "Universal Cred",
    description: "Portable, verifiable reputation that follows you across the web.",
    category: "Web3 identity",
    color: "#3b6cff",
    href: "https://universal-cred.vercel.app",
  },
  {
    name: "OnchainAura",
    description: "Visualises the aura of a wallet's on-chain identity.",
    category: "Web3 analytics",
    color: "#7c6cff",
    href: "https://onchainaura.vercel.app",
  },
  {
    name: "AI OS",
    description: "Agentic operating-system primitives and tool orchestration.",
    category: "AI systems",
    color: "#3ee0a8",
    href: "https://github.com/sujallgarg/ai-os",
  },
];

export const STATS = [
  { to: 5, suffix: "+", label: "Products shipped" },
  { to: 10, suffix: "+", label: "Experiments launched" },
  { to: 100, suffix: "", label: "AI personas per simulation" },
  { to: 240, suffix: "ms", label: "Voice-to-text latency" },
];

export const PROCESS = [
  {
    phase: "01",
    title: "Explore",
    italic: "the friction.",
    text: "Break the problem down, find where real users actually struggle, and validate the core interaction before building heavy infrastructure.",
    style: { background: "#ece7dc", color: "#0a0a0b" },
  },
  {
    phase: "02",
    title: "Build",
    italic: "the slice.",
    text: "A clean end-to-end slice: database, API, AI pipeline and a polished interface, with nothing unnecessary.",
    style: { background: "#ff5a1f", color: "#0a0a0b" },
  },
  {
    phase: "03",
    title: "Launch",
    italic: "early.",
    text: "Ship to production fast, put it in front of real people, and watch how they really use it.",
    style: { background: "#7c6cff", color: "#fff" },
  },
  {
    phase: "04",
    title: "Improve",
    italic: "relentlessly.",
    text: "Cut latency, sharpen edge cases and iterate on real usage and feedback, then do it all again.",
    style: { background: "#141416", color: "#ece7dc", border: "1px solid #ffffff1a" },
    accent: true,
  },
];

export const MARQUEE = [
  "Next.js",
  "Multi-agent AI",
  "TypeScript",
  "Voice intelligence",
  "PostgreSQL",
  "Browser physics",
  "Gemini · Groq",
  "Automation",
];
