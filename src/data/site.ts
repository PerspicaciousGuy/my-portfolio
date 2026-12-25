/**
 * Single source of truth for all site content.
 * Edit this file to update the portfolio — no component changes needed.
 */

export const site = {
  name: "Harshit Bishnoi",
  shortName: "Harshit",
  role: "Full-Stack Developer",
  heroIntro: "Building beautiful interfaces and scalable backends.",
  tagline:
    "I build beautiful interfaces and scalable backends — production APIs, and the apps, dashboards and billing around them.",
  location: "Jaipur, Rajasthan, India",
  email: "joy.0839b@gmail.com",
  url: "https://www.harshitbishnoi.dev",
  // ↑ The canonical host. Vercel redirects harshitbishnoi.dev to www, so this
  //   must stay www: the sitemap, canonical tags, og:url and schema.org markup
  //   all read it, and any of them pointing at a redirecting host is a mismatch.
  available: true,
} as const;

/** When the first public repository went up; "years shipping" counts from here. */
export const shippingSince = "2023-08-10";

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harshitbishnoi", handle: "Harshit Bishnoi" },
  { label: "GitHub", href: "https://github.com/PerspicaciousGuy", handle: "@PerspicaciousGuy" },
  { label: "X", href: "https://x.com/untitled_pg", handle: "@untitled_pg" },
  { label: "Instagram", href: "https://instagram.com/perspicaciousguy", handle: "@perspicaciousguy" },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
] as const;

export const about = {
  heading: "About",
  paragraphs: [
    "I'm a self-taught full-stack developer (BCA). I've spent the last three years shipping things — production-grade REST APIs, full-stack web apps, and automation bots that run in the wild.",
    "Most of what I build comes from wanting it to exist. A gym planner because I needed one. An exercise API because app developers had nothing decent to sync against. An open-source muscle map because I was building it anyway, so I made it public.",
    "When I'm not coding, I'm playing video games or working my way through a playlist. I'm currently open to work.",
  ],
} as const;

export type SkillGroup = {
  title: string;
  /** One line on what this actually means in practice — a tag cloud proves
   *  nothing on its own. */
  note: string;
  items: string[];
  /** Where on the site this skill is demonstrated. Evidence beats adjectives. */
  proof?: { label: string; href: string };
};

/**
 * The core stack: what I actually ship with, and where you can see it running.
 * Deliberately not a list of everything I've ever opened — that flattens the
 * things I'm good at into the things I've merely touched.
 */
export const skills: SkillGroup[] = [
  {
    title: "Backend & APIs",
    note: "Where I'm strongest. REST design, auth, validation at the boundary, rate limiting, versioned contracts.",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT & API keys",
      "Zod",
      "OpenAPI",
      "RFC 9457",
    ],
    proof: { label: "Run my API live", href: "/work/exercisedb-api" },
  },
  {
    title: "Data",
    note: "Schema design I'd defend, incremental sync, and the migrations I got wrong first.",
    items: ["PostgreSQL", "Supabase", "MongoDB", "Firebase"],
    proof: { label: "How the sync protocol works", href: "/work/exercisedb-api" },
  },
  {
    title: "Frontend",
    note: "Local-first apps that stay usable when the network isn't.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Swift"],
    proof: { label: "Local-first, then sync", href: "/blog/local-first-then-sync" },
  },
  {
    title: "Testing & shipping",
    note: "Integration tests against real routes. 304 of them on the API alone.",
    items: ["Vitest", "Supertest", "Docker", "Git", "Vercel"],
    proof: {
      label: "Test the API, not the function",
      href: "/blog/test-the-api-not-the-function",
    },
  },
];

/** Everything else I've worked with. Honest, but not competing for attention. */
export const alsoUsed = [
  "Python",
  "SQL",
  "Vue",
  "Framer Motion",
  "Telegram API",
  "Heroku",
  "HTML",
  "CSS",
];

export type TimelineEntry = {
  period: string;
  title: string;
  org?: string;
  description: string;
  kind: "education" | "build" | "milestone";
};

/**
 * Honest timeline. Dates come from real GitHub history and education.
 * No fabricated employment.
 */
export const timeline: TimelineEntry[] = [
  {
    period: "From Aug 2023",
    title: "BCA, Bachelor of Computer Applications",
    description:
      "Three-year degree in computer applications, taken alongside a self-directed track of shipping real projects.",
    kind: "education",
  },
  {
    period: "Aug 2023",
    title: "Started writing code in public",
    description:
      "First public repository. Began teaching myself development in the open, one project at a time.",
    kind: "milestone",
  },
  {
    period: "2025",
    title: "Automation & bots",
    description:
      "Built Telegram bots and a URL shortener with Node, Express and MongoDB — my first taste of running services other people actually use.",
    kind: "build",
  },
  {
    period: "Early 2026",
    title: "Went deep on backend",
    description:
      "Shipped production REST APIs with JWT auth, PostgreSQL, validation, rate limiting and an OpenAPI spec. Learned what 'production-ready' actually costs.",
    kind: "build",
  },
  {
    period: "2026 — now",
    title: "Shipped a product, not just an API",
    description:
      "ExerciseDB went from a catalog to a metered API product: API keys and usage tiers, an incremental sync protocol, RFC 9457 errors, billing, a developer dashboard and a docs site. Live in production, 304 tests. That's where I learned the difference between writing an endpoint and running a service other people depend on.",
    kind: "milestone",
  },
];

export type Project = {
  name: string;
  /** Set this to publish a case study at /work/<slug>. It must match the
   *  filename of an MDX file in src/content/work/. Omit for repo-only links. */
  slug?: string;
  blurb: string;
  description: string;
  stack: string[];
  /** Omit for a private repository. */
  repo?: string;
  live?: string;
  /** Shown in place of the buttons when there is nothing public to open. */
  note?: string;
  /** Text of the live button when "Live" is not right, for example "Live docs". */
  liveLabel?: string;
  featured: boolean;
  /** The one project that leads the section, in a full-width card. Exactly one
   *  project should set this — if everything is emphasised, nothing is. */
  highlight?: boolean;
  /** Hard numbers for the lead card. Evidence beats adjectives. */
  metrics?: { label: string; value: string }[];
  year: string;
};

export const projects: Project[] = [
  {
    name: "TraderLark",
    slug: "traderlark",
    blurb: "A trading journal for forex and prop traders: it records every trade, totals your mistakes and setups, and ends each week with one action.",
    description:
      "A trading journal for forex and prop traders. Statements import from CSV with every row checked and reconciled before anything is saved. Trades carry R multiples, chart snapshots and a strategy checklist; results break down by setup, symbol, session, weekday and mistake; a weekly review puts the week's results next to the trades behind them. Strategies are versioned with adherence per rule, and backtesting studies sit beside live results. Journals are stored in Supabase (Postgres, Auth and Storage) behind row-level security.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Vitest", "Playwright"],
    live: "https://www.traderlark.com",
    highlight: true,
    metrics: [
      { label: "Data", value: "Supabase, row-level security" },
      { label: "Import", value: "CSV, every row reconciled" },
      { label: "Checks", value: "Vitest + Playwright" },
      { label: "Users", value: "30+" },
    ],
    featured: true,
    year: "2026",
  },
  {
    name: "ExerciseDB API",
    slug: "exercisedb-api",
    blurb: "A metered, production API product — catalog, incremental sync, API keys, billing, dashboard and docs.",
    description:
      "A public exercise catalog client apps can sync and cache offline. Beyond the endpoints: API-key auth with usage tiers and rate limiting, an incremental sync protocol with tombstones, RFC 9457 errors, Lemon Squeezy billing, a developer dashboard and a docs site. The catalog holds 495 exercises across eight movement patterns, with a graph layer for variations, progressions and equipment-aware substitutes, plus a typed SDK and client examples in five languages. 304 tests. You can run real requests against it from the case study.",
    stack: ["Node.js", "Express", "PostgreSQL", "Supabase", "Zod", "Vitest", "OpenAPI", "Vue"],
    repo: "https://github.com/PerspicaciousGuy/exercises-api",
    live: "https://docs.harshitbishnoi.dev",
    liveLabel: "Live docs",
    featured: true,
    year: "2026",
  },
  {
    name: "GymPlanner",
    slug: "gymplanner",
    blurb: "A full fitness planner with AM/PM scheduling, nutrition tracking, and cloud sync.",
    description:
      "Workout scheduling, exercise logging, nutrition and health tracking, with local-first persistence and optional Firebase sync. Wrapped in a 'Liquid Glass' interface I designed to feel like a premium mobile app.",
    stack: ["React", "Vite", "JavaScript", "Firebase", "Tailwind CSS"],
    repo: "https://github.com/PerspicaciousGuy/GymPlanner",
    live: "https://gym-planner-green.vercel.app",
    featured: true,
    year: "2026",
  },
  {
    name: "ClaudeCodeThemes",
    slug: "claudecodethemes",
    blurb: "122 open-source themes for the Claude Code desktop app, most with an animated SVG scene behind the chat.",
    description:
      "An open-source library of 122 themes for the Claude Code desktop app, 114 of them with a drawn SVG scene animated in CSS. One plugin holds the library with a /ccthemes switcher: filter, search, preview, day and night pairs, usage widgets and a small mascot. A Node script builds the plugin, gallery, marketplace file and README tables from the theme folders, and checks every theme on each pull request. MIT licensed.",
    stack: ["TypeScript", "JavaScript", "SVG", "CSS", "Node.js", "GitHub Actions"],
    repo: "https://github.com/PerspicaciousGuy/ClaudeCodeThemes",
    live: "https://perspicaciousguy.github.io/ClaudeCodeThemes/",
    liveLabel: "Live gallery",
    featured: true,
    year: "2026",
  },
  {
    name: "Open Muscle Map",
    blurb: "An open-source, tappable front and rear muscle map: SVG art, JSON data and a small JavaScript controller.",
    description:
      "I was building a muscle map for my own project, so I made it open source. Front and rear views for male and female bodies, 112 named panels covering 32 muscles or muscle groups, heatmap colouring and keyboard-accessible selection. Schematic rather than a dissection-grade atlas. MIT licensed.",
    stack: ["SVG", "JSON", "JavaScript"],
    repo: "https://github.com/PerspicaciousGuy/Open-Muscle-Map",
    live: "https://perspicaciousguy.github.io/Open-Muscle-Map/",
    featured: true,
    year: "2026",
  },
  {
    name: "FitTrack",
    blurb: "A native iOS workout logger and plan coach, written in SwiftUI.",
    description:
      "A SwiftUI app for logging workouts set by set and following a training plan. Five tabs, row-based set logging, a home-screen widget and Live Activity, a shared design-system palette, unit tests in Swift Testing and UI tests that record screenshot tours. Builds against the newest iOS SDK with an iOS 18 deployment target. Working name: Strive.",
    stack: ["Swift", "SwiftUI", "WidgetKit", "Swift Testing"],
    note: "In development · private repository",
    featured: true,
    year: "2026",
  },
  {
    name: "Gleam",
    blurb: "A fast, local file and app launcher for Windows: press Alt+Space, type, press Enter.",
    description:
      "Searches file, folder, app and Start Menu names, including Microsoft Store apps, from a local SQLite index. Rust and Tauri 2 with a React front end, slash commands and recent searches. Its own code makes no network requests. Early 0.x release with a Windows installer, tested on Windows 11.",
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "SQLite"],
    repo: "https://github.com/PerspicaciousGuy/Gleam",
    featured: false,
    year: "2026",
  },
  {
    name: "Exercise Library API",
    blurb: "A REST API with JWT auth, ownership checks, and user-authored content.",
    description:
      "Register/login/me endpoints, exercise CRUD with ownership enforcement, category and muscle-group management, plus search, filtering and pagination. Hardened with helmet, CORS, and rate-limited auth routes.",
    stack: ["Node.js", "Express", "PostgreSQL", "JWT", "bcrypt"],
    repo: "https://github.com/PerspicaciousGuy/gymlogger_backend",
    featured: false,
    year: "2026",
  },
  {
    name: "Forex News Bot",
    blurb: "A Telegram bot tracking the four global Forex sessions with precision alerts.",
    description:
      "Monitors the Sydney, Tokyo, London and New York sessions, firing 30-minute warnings, 5-minute prep pings, and open/close/overlap alerts so traders can time their day.",
    stack: ["Python", "Telegram API", "Scheduling"],
    repo: "https://github.com/PerspicaciousGuy/Forex-News-Bot",
    featured: false,
    year: "2026",
  },
  {
    name: "URL Shortener",
    blurb: "A custom link shortener with an interstitial page and click tracking.",
    description:
      "Shorten-URL API with a timed interstitial page for monetization and basic click analytics. Built on Node, Express and MongoDB.",
    stack: ["Node.js", "Express", "MongoDB"],
    repo: "https://github.com/PerspicaciousGuy/Shortener",
    featured: false,
    year: "2025",
  },
  {
    name: "Filtering Bot",
    blurb: "A Dockerized Python bot with payment integration.",
    description:
      "A containerized Telegram bot with a database layer and integrated payment flow, deployable straight to Heroku.",
    stack: ["Python", "Docker", "Payments"],
    repo: "https://github.com/PerspicaciousGuy/filtering-bot",
    featured: false,
    year: "2026",
  },
  {
    name: "Telegram Link Bot",
    blurb: "A lightweight Python bot for link handling.",
    description: "A small utility bot built on the Telegram API.",
    stack: ["Python", "Telegram API"],
    repo: "https://github.com/PerspicaciousGuy/telegram-link-bot",
    featured: false,
    year: "2025",
  },
];

/** Everything featured, lead first. A CV has no "hero card" — it just needs
 *  the best work listed, in order. */
export const resumeProjects = projects.filter((p) => p.featured);

/* ── Homepage ─────────────────────────────────────────────────────────── */

/** A run of text. `mark` draws the wavy underline, `accent` colours it, `strong` sets it bold. */
export type Rich = (
  | string
  | { text: string; href?: string; mark?: boolean; accent?: boolean; strong?: boolean }
)[];

/** Technology name to logo file in /public/home/logos. Names without one show as text. */
export const logos: Record<string, string> = {
  Docker: "docker",
  Express: "express",
  Firebase: "firebase",
  Git: "git",
  JavaScript: "javascript",
  MongoDB: "mongodb",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  PostgreSQL: "postgresql",
  Python: "python",
  React: "react",
  Supabase: "supabase",
  Swift: "swift",
  "Tailwind CSS": "tailwindcss",
  TypeScript: "typescript",
  Vercel: "vercel",
  Vite: "vite",
  Vitest: "vitest",
  Zod: "zod",
};

export type HomeProject = {
  name: string;
  status: string;
  blurb: string;
  /** Omit when there is nothing public to open. */
  href?: string;
  /** Screenshot under /public. Without one the card shows the name on a plate. */
  image?: {
    src: string;
    alt: string;
    centered?: boolean;
    /** Shown in the dark theme instead, for projects that have one. */
    dark?: { src: string; alt: string };
    /** Animated SVGs under /public that play while the card is hovered, per theme. */
    scenes?: { light: string[]; dark: string[] };
    /** A line chart in the screenshot that draws itself: the image's width / height, and where the plot is. */
    chart?: { ratio: number; box: { left: string; top: string; width: string; height: string } };
  };
  /** Three phone screenshots, left to right, shown fanned out in place of `image`. */
  phones?: { src: string; alt: string }[];
  /** Keys of `logos`. */
  stack: string[];
  color?: string;
  /** A short fact shown beside the card on wide screens. Only for cards at the right edge. */
  remark?: string;
};

export const home = {
  game: { text: "Read this far? There’s a small game too.", label: "Play it", href: "/play" },
  availability: "Open to work and freelance",
  bio: [
    "I like it when an idea becomes ",
    { text: "working software", mark: true },
    ": the ",
    { text: "interface", mark: true, accent: true },
    ", the API, and the ",
    { text: "database", mark: true },
    ". Right now I'm building ",
    { text: "TraderLark", href: "https://www.traderlark.com", mark: true, accent: true },
    " and ",
    { text: "ExerciseDB", href: "https://docs.harshitbishnoi.dev", mark: true, accent: true },
    ", with ",
    { text: "GymPlanner", href: "#work", strong: true },
    ", ",
    { text: "Muscle Map", href: "#work", strong: true },
    " and ",
    { text: "FitTrack", href: "#work", strong: true },
    " alongside.",
  ] satisfies Rich,
  note: [
    "I write about what the work cost on the ",
    { text: "blog", href: "/blog", mark: true },
    ".",
  ] satisfies Rich,
  stackLine: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase", "Swift"],
  experience: {
    title: "Independent developer",
    org: "Self-directed projects · Jaipur, India",
    period: "Aug 2023 – Present",
    summary: "Building and running my own products, from the database to the interface.",
    points: [
      [
        "Building ",
        { text: "TraderLark", href: "https://www.traderlark.com", strong: true },
        ", a trading journal for forex and prop traders with 30+ users, on Next.js and Supabase.",
      ],
      [
        "Built ",
        { text: "ExerciseDB API", href: "https://docs.harshitbishnoi.dev", strong: true },
        ": catalog, incremental sync, API keys, billing, dashboard and docs.",
      ],
      ["Published ", { text: "Open Muscle Map", strong: true }, " and ", { text: "ClaudeCodeThemes", strong: true }, " as open source."],
      ["Writing ", { text: "FitTrack", strong: true }, ", a native iOS workout logger in SwiftUI."],
      ["Shipped Telegram bots and a URL shortener with Node, Express and MongoDB."],
    ] satisfies Rich[],
    stack: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "Supabase", "Swift"],
  },
  live: [
    {
      name: "TraderLark",
      status: "Live · 30+ users",
      remark: "109 test files and 58 browser specs keep this one honest.",
      blurb: "A trading journal for forex and prop traders that records every trade and ends each week with one action.",
      href: "/work/traderlark",
      image: {
        src: "/home/traderlark.jpg",
        alt: "TraderLark dashboard showing results and an equity curve",
        chart: { ratio: 1.6, box: { left: "23.35%", top: "41%", width: "45.4%", height: "16.5%" } },
      },
      stack: ["Next.js", "Supabase", "TypeScript"],
      color: "#0d9488",
    },
    {
      name: "ExerciseDB API",
      status: "Live · API and docs",
      blurb: "A metered API product: catalog, incremental sync, API keys, billing, dashboard and docs.",
      href: "/work/exercisedb-api",
      image: {
        src: "/home/exercisedb.jpg",
        alt: "ExerciseDB API documentation home with live search",
        dark: { src: "/home/exercisedb-dark.jpg", alt: "ExerciseDB API documentation home with live search, in its dark theme" },
      },
      stack: ["Node.js", "PostgreSQL", "Zod"],
      color: "#2563eb",
    },
    {
      name: "GymPlanner",
      status: "Live",
      blurb: "A fitness planner with AM/PM scheduling, nutrition tracking, and cloud sync.",
      remark: "Works fully offline. Firebase only syncs behind it.",
      href: "/work/gymplanner",
      image: { src: "/home/gymplanner.jpg", alt: "GymPlanner home page" },
      stack: ["React", "Vite", "Firebase"],
    },
    {
      name: "ClaudeCodeThemes",
      status: "Open source · MIT",
      blurb: "122 themes for the Claude Code desktop app, most with an animated scene behind the chat.",
      href: "/work/claudecodethemes",
      image: {
        src: "/home/claudecodethemes.jpg",
        alt: "Claude Code desktop app with the papercut-peaks theme and its theme picker open",
        dark: { src: "/home/claudecodethemes-dark.jpg", alt: "The scene from the black-hole theme" },
        scenes: {
          light: ["/home/scenes/papercut-peaks.svg", "/home/scenes/ukiyo-e-wave.svg", "/home/scenes/tulip-windmill.svg"],
          dark: ["/home/scenes/black-hole.svg", "/home/scenes/koi-pond.svg", "/home/scenes/onsen-snow.svg"],
        },
      },
      stack: ["TypeScript", "Node.js"],
      color: "#7c3aed",
    },
    {
      name: "Open Muscle Map",
      status: "Open source · MIT",
      blurb: "A tappable front and rear muscle map: SVG art, JSON data and a small JavaScript controller.",
      href: "https://perspicaciousguy.github.io/Open-Muscle-Map/",
      image: {
        src: "/home/musclemap.jpg",
        alt: "Open Muscle Map front and rear body diagrams",
        centered: true,
        dark: { src: "/home/musclemap-dark.jpg", alt: "Open Muscle Map front and rear body diagrams, in its dark theme" },
      },
      stack: ["JavaScript"],
      color: "#ea580c",
    },
  ] satisfies HomeProject[],
  building: [
    {
      name: "FitTrack",
      status: "In development",
      blurb: "A native iOS workout logger and plan coach, written in SwiftUI.",
      phones: [
        { src: "/home/fittrack-train.webp", alt: "FitTrack's Train tab with this week's workouts and today's finished session" },
        { src: "/home/fittrack-row.webp", alt: "Logging a barbell row in FitTrack, with a new record and the rest timer" },
        { src: "/home/fittrack-plank.webp", alt: "Timing a plank in FitTrack, three seconds over the target" },
      ],
      stack: ["Swift"],
      color: "#f05138",
    },
  ] satisfies HomeProject[],
  services: [
    { art: "web", title: "Web apps and dashboards", text: "Next.js and React apps with sign-in, billing and admin screens." },
    { art: "api", title: "APIs and backends", text: "Documented APIs in Node.js and Express on PostgreSQL, with auth and rate limiting." },
    { art: "mobile", title: "Mobile apps", text: "iOS apps in SwiftUI, and Expo apps that share logic with a web app." },
    { art: "bots", title: "Bots and automation", text: "Telegram bots and small services that run scheduled or repetitive work." },
  ],
  skills: [
    "TypeScript", "JavaScript", "Python", "Swift", "React", "Next.js", "Vite", "Tailwind CSS", "Node.js", "Express",
    "Zod", "OpenAPI", "REST APIs", "JWT & API keys", "PostgreSQL", "Supabase", "MongoDB", "Firebase", "Vitest",
    "Supertest", "Docker", "Git", "Vercel",
  ],
  education: { degree: "Bachelor of Computer Applications", period: "From 2023" },
};
