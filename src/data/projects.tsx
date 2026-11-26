/**
 * Project definitions — single source of truth for all portfolio projects.
 *
 * Imported by ProjectList.tsx. Edit here to add/remove/reorder projects.
 */

export interface Project {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  funNote: string;
  tags: { name: string }[];
  stackIcons?: string[];
  link: string;
  highlights: string[];
  showInternshipBadge?: boolean;
  screenshot?: string;
  isLive?: boolean;
  isWip?: boolean;
  kind?: string;
  /** Extra outbound links rendered alongside (or instead of) the primary link. */
  links?: { label: string; href: string }[];
  /** A static figure drawn in the right rail when there is no screenshot. */
  figure?: "agent-loop";
  /** One-line outcome shown at the foot of the technical-notes rail (no-screenshot rows). */
  result?: string;
}

export const projects: Project[] = [
  {
    index: "17",
    title: "PALnxt",
    subtitle: "Maritime maintenance platform — Flutter, .NET, React",
    description:
      "Production maritime PMS I ship at SpeeHive: a Flutter crew app, .NET/C# services and a React/TypeScript web console. 350+ commits and 136 merged PRs across the three codebases. Offline-first data capture, approvals, equipment hierarchy, document control and push notifications, used on vessels where the signal drops.",
    funNote:
      "Engineers log maintenance at sea with no signal. The app has to cope and the server catches up later.",
    tags: [
      { name: "Flutter" },
      { name: "TypeScript" },
      { name: ".NET" },
    ],
    stackIcons: ["/flutter.svg", "/typescript.svg", "/microsoft-sql-server.svg"],
    link: "https://speehive.com",
    highlights: [
      "350+ commits · 136 merged PRs across Flutter, .NET and React",
      "Offline-first crew app with a capture queue that replays on reconnect",
      "Self-hosted CI/CD for iOS + Android releases",
      "Vessel-group domain in .NET/EF Core with tenant isolation",
    ],
    kind: "PRODUCTION",
    result: "In production on vessels, used where the signal drops.",
  },
  {
    index: "01",
    title: "SpeeHive Social",
    subtitle: "Agentic AI Social Media Planner",
    description:
      "Flutter app with Clean Architecture that lets an agentic AI core decide when to query calendars and post to LinkedIn. Tool-calling AI, OAuth, multi-tone drafts.",
    funNote:
      "The agent stops reminding you to post — it just reads your calendar and drafts.",
    tags: [
      { name: "Flutter" },
      { name: "Dart" },
      { name: "Riverpod" },
      { name: "OpenAI" },
    ],
    stackIcons: ["/flutter.svg", "/reactjs.svg"],
    link: "https://github.com/muhammad-shameel-ks/speehive_social",
    highlights: [
      "Agentic AI tool-calling core",
      "Clean Architecture + Riverpod",
      "Google / Outlook → LinkedIn automation",
    ],
    kind: "AGENTIC APP",
  },
  {
    index: "02",
    title: "Agentic layer at SpeeHive",
    subtitle: "Asana, Linear and Sanity agents",
    description:
      "An Asana coding agent that retrieves repositories, edits code, and updates development tasks; a tool-calling Linear agent on Cloudflare Workers that handles AgentSession webhooks, calls tools, and writes AgentActivity entries; and a Sanity browser agent that checks specs for QA. Part of the team's three-agent AI layer, in daily use across the SpeeHive development workflow.",
    funNote:
      "The agents work where the team already works: they read the issue, do the work, and update the status.",
    tags: [
      { name: "Python" },
      { name: "MCP" },
      { name: "OpenAI" },
      { name: "Cloudflare Workers" },
      { name: "TypeScript" },
    ],
    stackIcons: ["/python.svg", "/typescript.svg", "/cloudflare.svg"],
    link: "/projects/asana-coding-agent",
    links: [
      { label: "Asana case study", href: "/projects/asana-coding-agent" },
      { label: "Linear case study", href: "/projects/linear-ai-agent" },
      {
        label: "Linear source",
        href: "https://github.com/muhammad-shameel-ks/speehive-linear-bot",
      },
    ],
    highlights: [
      "Asana: retrieves repos, edits code, and updates the development task",
      "Linear: AgentSession webhooks drive a tool-calling loop on live tools",
      "Sanity: an internal spec-QA browser agent; no public repo.",
      "All three in daily use across the SpeeHive development workflow",
      "Writes AgentActivity entries back into the Linear session",
    ],
    figure: "agent-loop",
  },
  {
    index: "04",
    title: "Scentence",
    subtitle: "Premium Fragrance E-commerce",
    description:
      "A premium fragrance e-commerce platform built for a client. Live at scentenceparfum.in with real customers and orders.",
    funNote:
      "A production storefront with real customers, orders, and revenue.",
    tags: [
      { name: "Next.js 16" },
      { name: "TypeScript" },
      { name: "Three.js/R3F" },
      { name: "Supabase" },
    ],
    stackIcons: [
      "/nextjs-light.svg",
      "/typescript.svg",
      "/supabase.svg",
      "/resend.svg",
    ],
    link: "https://scentenceparfum.in",
    highlights: [
      "Live production with real customers",
      "3D interactive mesh background",
      "Admin dashboard with order tracking",
    ],
    screenshot: "/projects/scentence.webp",
    isLive: true,
  },
  {
    index: "05",
    title: "Stock Salt",
    subtitle: "Real-time Inventory SaaS",
    description:
      "Multi-outlet inventory management with real-time sync across all POS terminals. Eliminates overselling between outlets.",
    funNote: "Built to replace spreadsheet-based stock tracking across outlets.",
    tags: [
      { name: "Next.js 15" },
      { name: "TypeScript" },
      { name: "Supabase Realtime" },
    ],
    stackIcons: [
      "/nextjs-light.svg",
      "/typescript.svg",
      "/supabase.svg",
      "/reactjs.svg",
    ],
    link: "https://github.com/muhammad-shameel-ks/stock-salt",
    highlights: [
      "Real-time stock sync across terminals",
      "Centralized master stock management",
      "Revenue analytics dashboard",
    ],
    screenshot: "/projects/stock-salt.webp",
    kind: "PRODUCT",
  },
  {
    index: "06",
    title: "Office Pal",
    subtitle: "College Management System",
    description:
      "Replaces paperwork with automated exam seating and administration.",
    funNote: "Replaced paper exam seating and administrative paperwork with one tool.",
    tags: [
      { name: "Flutter" },
      { name: "Supabase" },
      { name: "Riverpod" },
    ],
    stackIcons: ["/flutter.svg", "/supabase.svg"],
    link: "https://github.com/muhammad-shameel-ks/office_pal",
    highlights: [
      "Anti-cheat seating algorithm",
      "Print-ready PDF generation",
      "4 role-based dashboards",
    ],
    screenshot: "/projects/office-pal.webp",
    kind: "APP",
  },
  {
    index: "07",
    title: "KSDC Smart Helper",
    subtitle: "SQL tooling for non-technical staff",
    description:
      "Tooling built for the Kerala State Development Corporation for SC/ST: auto-generates SQL commands for non-tech staff and includes an EMI + GST calculator. Ships a solved production bug in duplicate-receipt checks.",
    funNote:
      "Making SQL and numbers accessible to everyone — staff use it daily.",
    tags: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Node.js" },
    ],
    stackIcons: [
      "/reactjs.svg",
      "/typescript.svg",
      "/nodejs.svg",
      "/microsoft-sql-server.svg",
    ],
    link: "https://github.com/muhammad-shameel-ks/ksdc-smart-helper",
    highlights: [
      "Auto SQL query generation",
      "EMI + GST calculator",
      "Solved duplicate-receipt production bug",
      "Simplified UI for non-tech users",
    ],
    showInternshipBadge: true,
    screenshot: "/projects/ksdc-smart.webp",
    kind: "GOVT TOOLING",
  },
  {
    index: "08",
    title: "Per-Monitor Workspaces",
    subtitle: "Omarchy Plugin — Open Source Contribution",
    description:
      "Published plugin for Omarchy (DHH's Linux distro) that gives Hyprland per-monitor workspace pinning. Each monitor gets its own 1-10 workspaces — switch screens without losing context. 300+ marketplace views.",
    funNote:
      "I hit a friction point in my daily-driver OS, fixed it, and shared it. 300+ people installed it.",
    tags: [
      { name: "QML" },
      { name: "Hyprland" },
      { name: "Linux" },
    ],
    stackIcons: ["/arch-linux.svg"],
    link: "https://github.com/muhammad-shameel-ks/omarchy-per-monitor-workspaces",
    highlights: [
      "Published on Omarchy Plugin Marketplace",
      "Per-monitor workspace pinning — up to 60 workspaces",
      "Auto-detected monitor order, zero config",
      "MIT licensed, open source",
    ],
    screenshot: "/projects/omarchy.png",
    kind: "OPEN SOURCE",
  },
  {
    index: "09",
    title: "ExpenseHive Modernization",
    subtitle: "Domain-driven Greenfield Rewrite",
    description:
      "Documented greenfield modernization — formal spec, UX research, approval-workflow domain model, ADR-driven architecture (Azure-native + Next.js), scheduled sweep worker.",
    funNote:
      "A spec-first modernization: formal requirements, domain model, and ADR-driven architecture.",
    tags: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "PostgreSQL" },
      { name: "Azure" },
    ],
    stackIcons: ["/nextjs-light.svg", "/typescript.svg", "/postgresql.svg"],
    link: "https://github.com/muhammad-shameel-ks/expence-hive-modernization",
    highlights: [
      "Formal spec + ADRs",
      "Approval-workflow domain model",
      "Scheduled sweep worker (ADR-0018)",
    ],
    kind: "ARCHITECTURE",
  },
  {
    index: "10",
    title: "n8n Easy Webhooks",
    subtitle: "Zero-Config Tunneling",
    description: "Auto Cloudflare Tunnel for local n8n development.",
    funNote: "Automates Cloudflare Tunnel setup for local n8n development.",
    tags: [
      { name: "Python" },
      { name: "Docker" },
      { name: "Cloudflare" },
    ],
    stackIcons: ["/python.svg", "/docker-engine.svg", "/cloudflare.svg"],
    link: "https://github.com/muhammad-shameel-ks/n8n-easy-webhook",
    highlights: [
      "Auto Cloudflare Tunnel provisioning",
      "Dynamic webhook URL config",
      "Dual CLI + TUI interface",
    ],
  },
  {
    index: "11",
    title: "DMS Speech-to-Text",
    subtitle: "Zero-idle dictation plugin for Hyprland",
    description:
      "A minimal-resource dictation plugin for Dank Material Shell — records voice, transcribes it with Mistral Voxtral cloud STT, and auto-pastes the transcript into whatever window is focused. Nothing runs at idle.",
    funNote: "Because reaching for the keyboard mid-thought kills the thought.",
    tags: [
      { name: "QML" },
      { name: "Shell" },
      { name: "Mistral API" },
    ],
    link: "https://github.com/muhammad-shameel-ks/dms-stt",
    highlights: [
      "No resident processes — just a ~15KB C mic-meter binary while recording",
      "Global toggle bindable to any Hyprland keybind",
      "Cloud STT at $0.003/min instead of a local model hogging RAM",
    ],
    kind: "HYPRLAND PLUGIN",
  },
  {
    index: "12",
    title: "Unified Agent Control",
    subtitle: "One config layer for Claude, opencode, Gemini CLI agents",
    description:
      "A Linux-first tool that unifies scattered AI-agent config files (~/.claude.json, ~/.config/opencode, ~/.gemini/config) into a single managed layout via symlinks, so switching between agent CLIs doesn't mean reconfiguring each one from scratch.",
    funNote:
      "Pre-1.0. The README states the limits clearly because it rewrites real configuration files.",
    tags: [
      { name: "TypeScript" },
      { name: "Linux" },
      { name: "CLI" },
    ],
    link: "https://github.com/muhammad-shameel-ks/unified-agent-control",
    highlights: [
      "Symlinks scattered agent configs into a single ~/.config/uac source of truth",
      "Tested on X11 and Wayland, including Hyprland",
      "Ships its own data-safety warnings — it reads and rewrites real config files",
    ],
    isWip: true,
    kind: "CLI TOOL",
  },
  {
    index: "13",
    title: "Menma Catering & Events",
    subtitle: "Premium Event Company Landing",
    description:
      "Astro static landing for a high-end wedding and event company — video hero, masonry gallery, testimonials, 19-service accordion.",
    funNote:
      "Full-viewport auto-cycling video hero with a mobile static fallback.",
    tags: [
      { name: "Astro" },
      { name: "CSS" },
      { name: "Bun" },
    ],
    stackIcons: ["/typescript.svg"],
    link: "https://menma-catering-and-events.vercel.app",
    highlights: [
      "Video hero with mobile fallback",
      "Masonry gallery + testimonials",
      "19-service accordion",
    ],
    screenshot: "/projects/menma.webp",
    isLive: true,
    kind: "LANDING PAGE",
  },
  {
    index: "14",
    title: "Chemmeenz",
    subtitle: "Kerala Seafood Restaurant Landing",
    description:
      "Astro site for a Palakkad restaurant — cinematic hero, signature dish gallery, reviews carousel, contact/location.",
    funNote: "A single-page restaurant site built to load fast on mobile.",
    tags: [
      { name: "Astro" },
      { name: "CSS" },
      { name: "Bun" },
    ],
    stackIcons: ["/typescript.svg"],
    link: "https://chemmeenz.vercel.app",
    highlights: [
      "Cinematic vignette hero",
      "Dish gallery + reviews carousel",
      "Responsive single-page",
    ],
    screenshot: "/projects/chemmeenz.webp",
    isLive: true,
    kind: "LANDING PAGE",
  },
  {
    index: "15",
    title: "Clinic Management",
    subtitle: "Tauri Desktop App",
    description:
      "Tauri + React + TypeScript desktop app with a GitHub Actions pipeline that builds and releases Windows + Linux binaries on version tags.",
    funNote:
      "Native desktop from web tech — with CI that ships real installers.",
    tags: [
      { name: "Tauri" },
      { name: "React" },
      { name: "Rust" },
    ],
    stackIcons: ["/reactjs.svg", "/typescript.svg"],
    link: "https://github.com/muhammad-shameel-ks/clinic-management",
    highlights: [
      "Tauri + React desktop app",
      "Automated Win/Linux release pipeline",
      "GitHub Releases per version tag",
    ],
    kind: "DESKTOP",
  },
  {
    index: "16",
    title: "Bakery POS",
    subtitle: "Tauri Desktop POS",
    description:
      "Tauri + React + TypeScript point-of-sale desktop app with the same CI/CD release pipeline for Windows and Linux.",
    funNote: "Inventory on your coffee counter, not a cloud you don't control.",
    tags: [
      { name: "Tauri" },
      { name: "React" },
      { name: "Rust" },
    ],
    stackIcons: ["/reactjs.svg", "/typescript.svg"],
    link: "https://github.com/muhammad-shameel-ks/bakery-pos",
    highlights: [
      "Tauri desktop POS",
      "Cross-platform installers",
      "Local-first, no cloud dependency",
    ],
    kind: "DESKTOP",
  },
  {
    index: "18",
    title: "Hermes Mobile",
    subtitle: "Native mobile client for my AI agent",
    description:
      "Expo + React Native client for the Hermes agent — talk to the same agent that runs my desktop from a phone, with streaming replies and a native iOS/Android shell around it.",
    funNote: "A mobile client for the same agent runtime used on desktop.",
    tags: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "TypeScript" },
    ],
    stackIcons: ["/reactjs.svg", "/typescript.svg"],
    link: "https://github.com/muhammad-shameel-ks/hermes-mobile",
    highlights: [
      "Expo + React Native, one codebase for iOS and Android",
      "Talks to the Hermes agent runtime",
      "Streaming replies with native navigation",
    ],
    kind: "APP",
    isWip: true,
  },
  {
    index: "19",
    title: "Shey's STT",
    subtitle: "Fast cloud speech-to-text for Wayland",
    description:
      "Rust daemon that dictates anywhere on Hyprland: holds the mic, streams audio to a cloud STT model and types the transcript straight into the focused window. No idle process, no browser tab.",
    funNote: "Reaching for the keyboard mid-thought kills the thought.",
    tags: [
      { name: "Rust" },
      { name: "Wayland" },
      { name: "Hyprland" },
    ],
    stackIcons: ["/arch-linux.svg"],
    link: "https://github.com/muhammad-shameel-ks/sheys-stt",
    highlights: [
      "Rust, zero idle CPU",
      "Dictates into any focused window",
      "Cloud STT without a browser in the loop",
    ],
    kind: "RUST TOOL",
  },
  {
    index: "20",
    title: "Gymly",
    subtitle: "Workout tracker with a Duolingo streak habit",
    description:
      "Flutter training log with a playful, high-contrast UI. Its release pipeline runs release-please → auto-merge → tag → attached builds, so shipping a version is boring on purpose.",
    funNote: "A personal training log with a release pipeline that runs on every version tag.",
    tags: [
      { name: "Flutter" },
      { name: "Dart" },
    ],
    stackIcons: ["/flutter.svg"],
    link: "https://github.com/muhammad-shameel-ks/gymly",
    highlights: [
      "Flutter UI with playful motion",
      "release-please → auto-merge → tag → attach",
      "Personal training log, used while lifting",
    ],
    kind: "APP",
  },
  {
    index: "21",
    title: "OMP Model Profiles",
    subtitle: "Named model + thinking-level profiles for Oh My Pi",
    description:
      "Fullscreen TUI that applies, snapshots and edits per-role model and reasoning-level assignments for the omp agent harness, so the right model answers the right kind of question.",
    funNote: "Named profiles for assigning the right model and reasoning level to each role.",
    tags: [
      { name: "TypeScript" },
      { name: "TUI" },
    ],
    stackIcons: ["/typescript.svg"],
    link: "https://github.com/muhammad-shameel-ks/omp-model-profiles",
    highlights: [
      "Fullscreen TUI dashboard",
      "Apply, snapshot and restore profiles",
      "Per-role model and thinking-level assignment",
    ],
    kind: "PLUGIN",
  },
];
