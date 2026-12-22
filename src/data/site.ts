/**
 * Single source of truth for all site content.
 * Edit this file to update the portfolio. No component changes needed.
 */

export const site = {
  name: "Harshit Bishnoi",
  role: "Full-Stack Developer",
  tagline:
    "I build TraderLark, a trading journal for forex and prop traders, and the APIs, dashboards and apps around it.",
  location: "Jaipur, Rajasthan, India",
  city: "Jaipur",
  region: "Rajasthan",
  email: "joy.0839b@gmail.com",
  url: "https://www.harshitbishnoi.dev",
  // ↑ The canonical host. Vercel redirects harshitbishnoi.dev to www, so this
  //   must stay www: the sitemap, canonical tags, og:url and schema.org markup
  //   all read it, and any of them pointing at a redirecting host is a mismatch.
} as const;

/** A square photo under /public, shown beside the name. While null the page shows initials. */
export const portrait: string | null = null;

/** A link to the TraderLark demo video. While null, no video link is shown. */
export const demoVideo: string | null = null;

export const intro =
  "I like building a product the whole way through: the screens, the API and the database. In my own time I build TraderLark, a trading journal with 30 users.";

export const facts = [
  { icon: "work", text: "3+ years shipping my own projects" },
  { icon: "pin", text: "Jaipur, India · open to remote roles" },
  { icon: "code", text: "Next.js · React · TypeScript · Node.js · PostgreSQL" },
  { icon: "mail", text: site.email, href: `mailto:${site.email}` },
] as const;

export const socials = [
  { icon: "github", label: "GitHub", href: "https://github.com/PerspicaciousGuy" },
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/harshitbishnoi" },
  { icon: "x", label: "X", href: "https://x.com/untitled_pg" },
  { icon: "instagram", label: "Instagram", href: "https://instagram.com/perspicaciousguy" },
] as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/blog" },
  { label: "Résumé", href: "/resume" },
] as const;

/** The main pieces of work, shown as expandable entries. */
export type Work = {
  name: string;
  mark: string;
  role: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const work: Work[] = [
  {
    name: "TraderLark",
    mark: "TL",
    role: "Sole developer",
    period: "Oct 2026 – Present",
    summary: "A trading journal for forex and prop traders, live and free to use. 30 users as of December 2026.",
    bullets: [
      "Imports CSV and MT4/MT5 statements and checks every row before anything is saved, with read-only MetaTrader and cTrader sync.",
      "Bar-by-bar backtest replay that hides future candles, plus versioned strategy rules checked against each trade.",
      "Prop firm challenge tracking: loss limits, fees and payouts.",
      "An MCP server, so traders can use their own journal from Claude and ChatGPT.",
      "Built across 490+ merged pull requests with Vitest and Playwright tests.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vitest", "Playwright", "MCP"],
    links: [
      { label: "traderlark.com", href: "https://www.traderlark.com" },
      { label: "Case study", href: "/work/traderlark" },
    ],
    image: {
      src: "/previews/traderlark-dashboard.jpg",
      alt: "TraderLark dashboard showing demo trades",
      width: 1600,
      height: 1000,
    },
  },
  {
    name: "ExerciseDB API",
    mark: "EX",
    role: "Sole developer",
    period: "2026",
    summary: "A public exercise catalog that fitness apps can sync and use offline.",
    bullets: [
      "495 exercises, with progressions and equipment-aware substitutes.",
      "API keys with daily quotas, incremental sync with tombstones and RFC 9457 errors.",
      "A developer dashboard, a docs site and 292 tests.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Supabase", "Zod", "Vitest", "OpenAPI"],
    links: [
      { label: "docs.harshitbishnoi.dev", href: "https://docs.harshitbishnoi.dev" },
      { label: "Case study", href: "/work/exercisedb-api" },
      { label: "Source", href: "https://github.com/PerspicaciousGuy/exercises-api" },
    ],
  },
];

export type Project = {
  name: string;
  /** Set this to publish a case study at /work/<slug>. It must match the
   *  filename of an MDX file in src/content/work/. */
  slug?: string;
  blurb: string;
  stack: string[];
  /** Omit for a private repository. */
  repo?: string;
  live?: string;
  note?: string;
  /** Shown as a card. The rest are listed under "More". */
  featured: boolean;
  /** Printed on the résumé. */
  resume?: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    name: "TraderLark",
    slug: "traderlark",
    blurb: "A trading journal for forex and prop traders, with imports, backtest replay, prop tracking and an MCP server.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    live: "https://www.traderlark.com",
    featured: false,
    resume: true,
    year: "2026",
  },
  {
    name: "ExerciseDB API",
    slug: "exercisedb-api",
    blurb: "A metered exercise catalog API with sync, API keys, a dashboard and docs.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    repo: "https://github.com/PerspicaciousGuy/exercises-api",
    live: "https://docs.harshitbishnoi.dev",
    featured: false,
    resume: true,
    year: "2026",
  },
  {
    name: "ClaudeCodeThemes",
    blurb: "An open-source library of 112 themes for the Claude Code desktop app, with a theme switcher.",
    stack: ["TypeScript", "SVG", "CSS"],
    repo: "https://github.com/PerspicaciousGuy/ClaudeCodeThemes",
    featured: true,
    resume: true,
    year: "2026",
  },
  {
    name: "GymPlanner",
    slug: "gymplanner",
    blurb: "A fitness planner with AM/PM scheduling, nutrition tracking and cloud sync.",
    stack: ["React", "Vite", "Firebase"],
    repo: "https://github.com/PerspicaciousGuy/GymPlanner",
    live: "https://gym-planner-green.vercel.app",
    featured: true,
    resume: true,
    year: "2026",
  },
  {
    name: "Open Muscle Map",
    blurb: "A tappable front and rear muscle map: SVG art, JSON data and a small JavaScript controller.",
    stack: ["SVG", "JSON", "JavaScript"],
    repo: "https://github.com/PerspicaciousGuy/Open-Muscle-Map",
    live: "https://perspicaciousguy.github.io/Open-Muscle-Map/",
    featured: true,
    year: "2026",
  },
  {
    name: "Quiet Library",
    slug: "quiet-library",
    blurb: "A PWA audiobook player that streams from your own Google Drive and keeps playing offline.",
    stack: ["Next.js", "Supabase", "PWA"],
    repo: "https://github.com/PerspicaciousGuy/audiobooks-player",
    live: "https://greasy-bethanne-ebooks-0926d76e.koyeb.app",
    featured: true,
    year: "2026",
  },
  {
    name: "FitTrack",
    blurb: "A native iOS workout logger and plan coach in SwiftUI.",
    stack: ["Swift", "SwiftUI"],
    note: "In development · private repository",
    featured: false,
    year: "2026",
  },
  {
    name: "Gleam",
    blurb: "A local file and app launcher for Windows, built with Rust and Tauri.",
    stack: ["Rust", "Tauri"],
    repo: "https://github.com/PerspicaciousGuy/SpotlightSearch",
    featured: false,
    year: "2026",
  },
  {
    name: "Exercise Library API",
    blurb: "A REST API with JWT auth, ownership checks and user-authored content.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    repo: "https://github.com/PerspicaciousGuy/gymlogger_backend",
    featured: false,
    year: "2026",
  },
  {
    name: "Forex News Bot",
    blurb: "A Telegram bot that sends alerts around the four forex sessions.",
    stack: ["Python", "Telegram API"],
    repo: "https://github.com/PerspicaciousGuy/Forex-News-Bot",
    featured: false,
    year: "2026",
  },
  {
    name: "Filtering Bot",
    blurb: "A Dockerized Python Telegram bot with a payment flow.",
    stack: ["Python", "Docker"],
    repo: "https://github.com/PerspicaciousGuy/filtering-bot",
    featured: false,
    year: "2026",
  },
  {
    name: "URL Shortener",
    blurb: "A link shortener with an interstitial page and click tracking.",
    stack: ["Node.js", "Express", "MongoDB"],
    repo: "https://github.com/PerspicaciousGuy/Shortener",
    featured: false,
    year: "2025",
  },
  {
    name: "Telegram Link Bot",
    blurb: "A small Python bot for link handling.",
    stack: ["Python", "Telegram API"],
    repo: "https://github.com/PerspicaciousGuy/telegram-link-bot",
    featured: false,
    year: "2025",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
/** Everything else, minus the two already shown under Work. */
export const otherProjects = projects.filter((p) => !p.featured && !work.some((w) => w.name === p.name));
export const resumeProjects = projects.filter((p) => p.resume);

export const skills: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Swift"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite", "Vue"] },
  { title: "Backend", items: ["Node.js", "Express", "REST APIs", "Zod", "OpenAPI", "JWT & API keys", "MCP"] },
  { title: "Data", items: ["PostgreSQL", "Supabase", "MongoDB", "Firebase"] },
  { title: "Testing & shipping", items: ["Vitest", "Playwright", "Supertest", "Docker", "Git", "Vercel"] },
];

export const education = [
  {
    title: "Master of Computer Applications (MCA)",
    org: "Chandigarh University",
    period: "2026 – 2028",
    mark: "CU",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    org: "CGPA 7.61",
    period: "2023 – 2026",
    mark: "BCA",
  },
] as const;
