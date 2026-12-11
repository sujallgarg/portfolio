import type { IconName } from "@/components/Icon";

export const SITE = {
  name: "Sujal Garg",
  role: "Full-Stack Developer & AI Automation Engineer",
  roleLead: "Full-Stack Developer",
  roleAccent: "AI Automation Engineer",
  statement:
    "I build AI-powered products, automate workflows, and turn ideas into real-world applications.",
  url: "https://sujalgarg.vercel.app",
  email: "sujallgarg@gmail.com",
  location: "India",
};

/* ------------------------------------------------------------------
 * Social profiles
 * Only verified URLs are filled in. Entries with `href: null` are
 * placeholders: add the real profile URL and handle to switch them on.
 * ------------------------------------------------------------------ */
export type Social = {
  id: string;
  label: string;
  icon: IconName;
  handle: string | null;
  href: string | null;
};

export const SOCIALS: Social[] = [
  { id: "x", label: "X (Twitter)", icon: "x", handle: "@sujal_twt", href: "https://x.com/sujal_twt" },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "linkedin",
    handle: "in/sujal-garg",
    href: "https://www.linkedin.com/in/sujal-garg-b2a820373/",
  },
  { id: "github", label: "GitHub", icon: "github", handle: "sujallgarg", href: "https://github.com/sujallgarg" },
  // TODO: add Instagram profile URL and handle
  { id: "instagram", label: "Instagram", icon: "instagram", handle: null, href: null },
  // TODO: add YouTube channel URL and handle
  { id: "youtube", label: "YouTube", icon: "youtube", handle: null, href: null },
  // TODO: add Product Hunt profile URL and handle
  { id: "producthunt", label: "Product Hunt", icon: "producthunt", handle: null, href: null },
  // TODO: add TrustMRR profile URL and handle
  { id: "trustmrr", label: "TrustMRR", icon: "trustmrr", handle: null, href: null },
];

export const LIVE_SOCIALS = SOCIALS.filter((s): s is Social & { href: string } => Boolean(s.href));

/* ------------------------------------------------------------------
 * Featured projects
 * ------------------------------------------------------------------ */
export type FeaturedProject = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl: string;
  displayUrl: string;
  githubUrl?: string;
  image: string;
};

export const FEATURED: FeaturedProject[] = [
  {
    id: "scenara",
    name: "Scenara",
    category: "AI · SaaS · Startup validation",
    tagline: "Test before you build.",
    description:
      "An AI-powered startup idea validation platform. Scenara puts your idea in front of simulated customer personas before you spend months building it.",
    features: [
      "Simulates different AI customer personas",
      "Challenges startup ideas and assumptions",
      "Identifies potential weaknesses, risks and opportunities",
      "Helps founders understand potential customer reactions",
      "Supports marketing campaign testing before publishing",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini", "Python", "AI agents"],
    liveUrl: "https://scenara.is-a.si/",
    displayUrl: "scenara.is-a.si",
    githubUrl: "https://github.com/sujallgarg/scenara",
    image: "/projects/scenara.webp",
  },
  {
    id: "voxflow",
    name: "VoxFlow",
    category: "AI · Voice · Productivity",
    tagline: "Speak it. Get ready-to-use text.",
    description:
      "An AI-powered voice-to-ready-text and multilingual communication tool that turns speech and meetings into usable output.",
    features: [
      "Voice-to-text capabilities",
      "Multilingual communication",
      "Meeting summaries",
      "Action items and meeting insights",
    ],
    tech: ["React", "TypeScript", "Node.js", "Fastify", "Groq", "Browser extension APIs"],
    // Requested domain https://voxflow.devs.surf/ does not resolve yet (checked 2026-12-11).
    // Switch liveUrl/displayUrl to it once its DNS is live.
    liveUrl: "https://voxflow-one.vercel.app/",
    displayUrl: "voxflow-one.vercel.app",
    githubUrl: "https://github.com/sujallgarg/voxflow",
    image: "/projects/voxflow.webp",
  },
  {
    id: "roast-arena",
    name: "Roast Arena",
    category: "Social · Brand battles",
    tagline: "Brands Fight. You Judge.",
    description:
      "A brand competition and audience voting platform where brands go head-to-head and the community decides who wins.",
    features: [
      "1v1 brand matchups with live community voting",
      "AI roast assistants and B2B analytics dashboards",
    ],
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Zustand", "TanStack Query"],
    // Requested URL https://rostarena.vercel.app/ returns DEPLOYMENT_NOT_FOUND (checked 2026-12-11);
    // the live Roast Arena deployment is at roastarena.vercel.app.
    liveUrl: "https://roastarena.vercel.app/",
    displayUrl: "roastarena.vercel.app",
    githubUrl: "https://github.com/sujallgarg/roast-arena",
    image: "/projects/roast-arena.webp",
  },
];

/* ------------------------------------------------------------------
 * More projects & experiments
 * ------------------------------------------------------------------ */
export type MoreProject = {
  name: string;
  category: string;
  status: "Live" | "Experiment" | "Archived";
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
};

export const MORE_PROJECTS: MoreProject[] = [
  {
    name: "ZenTower",
    category: "Browser game",
    status: "Live",
    description: "Physics-driven tower stacking game with daily global leaderboards.",
    tech: ["React", "Matter.js", "Supabase"],
    liveUrl: "https://zentower.vercel.app",
    githubUrl: "https://github.com/sujallgarg/zentower",
    image: "/projects/zentower.webp",
  },
  {
    name: "AutonomOps",
    category: "AI automation",
    status: "Live",
    description: "Autonomous front-office AI agent for local service businesses with scheduling and Stripe workflows.",
    tech: ["Next.js", "Gemini", "Stripe", "PostgreSQL"],
    liveUrl: "https://autonom-ops.vercel.app",
    githubUrl: "https://github.com/sujallgarg/AutonomOps",
    image: "/projects/autonomops.webp",
  },
  {
    name: "Mahqee",
    category: "Web product",
    status: "Live",
    description: "Production web platform designed and shipped with a custom full-stack architecture.",
    tech: ["React", "TypeScript"],
    liveUrl: "https://mahqee.com",
    image: "/projects/mahqee.webp",
  },
  {
    name: "OnchainAura",
    category: "Web3 · Analytics",
    status: "Live",
    description: "On-chain identity and wallet aura visualization built for fast exploration.",
    tech: ["React", "TypeScript", "Web3"],
    liveUrl: "https://onchainaura.vercel.app",
    githubUrl: "https://github.com/sujallgarg/onchainaura",
  },
  {
    name: "Universal Cred",
    category: "Web3 · Identity",
    status: "Experiment",
    description: "Portable credentialing and verifiable reputation experiment on the web.",
    tech: ["Next.js", "TypeScript", "Web3"],
    githubUrl: "https://github.com/sujallgarg/universal-cred",
  },
  {
    name: "AI OS",
    category: "AI systems",
    status: "Experiment",
    description: "TypeScript exploration into agentic operating-system primitives and tool orchestration.",
    tech: ["TypeScript", "AI agents"],
    githubUrl: "https://github.com/sujallgarg/ai-os",
  },
  {
    name: "Cognify",
    category: "AI · Competitor intelligence",
    status: "Archived",
    description: "AI workflow that turned competitor product and messaging changes into structured briefs.",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
  },
];

/* ------------------------------------------------------------------
 * About
 * ------------------------------------------------------------------ */
export const INTERESTS = [
  { title: "Building SaaS products", text: "Taking an idea from a blank repo to a product people can sign up for." },
  { title: "Experimenting with startup ideas", text: "Small, fast bets to find out what's actually worth building." },
  { title: "Developing AI-powered applications", text: "Agents, voice and LLM workflows that do real work, not demos." },
  { title: "Automating workflows", text: "Replacing repetitive manual steps with systems that run themselves." },
  { title: "Learning by launching", text: "Shipping real products and learning from how people actually use them." },
];

export const PROCESS = [
  { step: "01", title: "Explore", text: "Find the real friction and validate the core idea before building heavy infrastructure." },
  { step: "02", title: "Build", text: "A clean end-to-end slice: database, API, AI pipeline and interface, nothing extra." },
  { step: "03", title: "Launch", text: "Ship early, put it in front of real people and watch how they use it." },
  { step: "04", title: "Improve", text: "Tighten the rough edges and iterate on real usage and feedback." },
];

/* ------------------------------------------------------------------
 * Skills
 * ------------------------------------------------------------------ */
export const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "Express", "Python"] },
  { group: "Data", items: ["PostgreSQL", "Prisma", "MongoDB"] },
  { group: "AI & Automation", items: ["LangChain", "LangGraph", "AI automation tools"] },
  { group: "Web3", items: ["Solidity"] },
];

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
