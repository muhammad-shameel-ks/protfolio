import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Agent = { name: string; desc: string; icon: string; href: string };
type Tool = { name: string; icon?: string };

// Icons: dashboard-icons (homarr-labs) where available, otherwise the
// project's own repo; Codex and Antigravity marks from lobe-icons. Stored in /public/agents.
const agents: Agent[] = [
  { name: "Claude Code", desc: "Anthropic's terminal agent", icon: "/agents/claude-code.svg", href: "https://claude.com/product/claude-code" },
  { name: "Codex", desc: "OpenAI's coding agent", icon: "/agents/codex.svg", href: "https://openai.com/codex" },
  { name: "Antigravity", desc: "Google's agent-first IDE", icon: "/agents/antigravity.svg", href: "https://antigravity.google" },
  { name: "opencode", desc: "Open-source agent for the terminal", icon: "/agents/opencode.svg", href: "https://opencode.ai" },
  { name: "Pi", desc: "Minimal, hackable agent toolkit", icon: "/agents/pi.svg", href: "https://github.com/earendil-works/pi" },
  { name: "Oh My Pi", desc: "Pi with the IDE wired in", icon: "/agents/oh-my-pi.svg", href: "https://omp.sh" },
  { name: "T3 Code", desc: "One UI for every agent, any device", icon: "/agents/t3code.png", href: "https://t3.codes" },
  { name: "Herdr", desc: "The runtime my agents live on", icon: "/agents/herdr.svg", href: "https://herdr.dev" },
];

const groups: { label: string; tools: Tool[] }[] = [
  {
    label: "AI & automation",
    tools: [
      { name: "OpenAI APIs", icon: "/openai.png" },
      { name: "MCP", icon: "/mcp.png" },
      { name: "n8n", icon: "/n8n.svg" },
      { name: "Tool calling" },
    ],
  },
  {
    label: "Application",
    tools: [
      { name: "TypeScript", icon: "/typescript.svg" },
      { name: "React", icon: "/reactjs.svg" },
      { name: "Next.js", icon: "/nextjs-light.svg" },
      { name: "Node.js", icon: "/nodejs.svg" },
      { name: "Flutter", icon: "/flutter.svg" },
      { name: ".NET / C#" },
      { name: "Python", icon: "/python.svg" },
      { name: "Astro" },
    ],
  },
  {
    label: "Data",
    tools: [
      { name: "PostgreSQL", icon: "/postgresql.svg" },
      { name: "Supabase", icon: "/supabase.svg" },
      { name: "SQL Server", icon: "/microsoft-sql-server.svg" },
      { name: "MySQL", icon: "/mysql.png" },
      { name: "PocketBase", icon: "/pocketbase.png" },
    ],
  },
  {
    label: "Infrastructure",
    tools: [
      { name: "Docker", icon: "/docker-engine.svg" },
      { name: "Kubernetes (K3s)", icon: "/kubernetes.svg" },
      { name: "GitHub Actions", icon: "/githubactions-light.svg" },
      { name: "Cloudflare Workers", icon: "/cloudflare.svg" },
      { name: "Tailscale", icon: "/tailscale.png" },
      { name: "Linux", icon: "/linux.svg" },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="px-6 md:px-12 lg:px-20 py-20 md:py-28">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end mb-10 md:mb-12">
          <div className="md:col-span-7">
            <span className="font-[Silkscreen] text-[12px] tracking-widest uppercase text-accent">
              The stack
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-fg mt-3">
              Tools I reach for.
            </h2>
          </div>
          <p className="md:col-span-5 text-fg-muted text-base font-light leading-relaxed">
            The agents I write code with, and the stack I ship on.
          </p>
        </div>

        {/* Coding agents */}
        <div className="rounded-2xl bg-[#151413] text-zinc-100 p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Coding agents
            </h3>
            <span className="font-mono text-[11px] text-zinc-600">{agents.length} in rotation</span>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-xl overflow-hidden">
            {agents.map((a, i) => (
              <motion.li
                key={a.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="bg-[#151413] shadow-[0_0_0_1px_rgba(255,255,255,0.07)]"
              >
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-full p-4 hover:bg-white/[0.04] transition-colors focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-10 h-10 rounded-lg bg-white/[0.06] ring-1 ring-white/10 flex items-center justify-center">
                      <img src={a.icon} alt="" width={22} height={22} className="w-[22px] h-[22px] object-contain" loading="lazy" decoding="async" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-200 transition-colors" />
                  </div>
                  <span className="mt-4 text-sm font-medium text-zinc-100">{a.name}</span>
                  <span className="mt-1 text-[11.5px] leading-snug text-zinc-500">{a.desc}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Everything else */}
        <dl className="mt-10">
          {groups.map((g) => (
            <div key={g.label} className="grid md:grid-cols-12 gap-3 md:gap-10 py-5 border-t border-border first:border-fg/80">
              <dt className="md:col-span-3 font-mono text-[11px] uppercase tracking-wider text-fg-faint pt-1">
                {g.label}
              </dt>
              <dd className="md:col-span-9 flex flex-wrap gap-x-6 gap-y-3">
                {g.tools.map((t) => (
                  <span key={t.name} className="inline-flex items-center gap-2 text-sm text-fg">
                    {t.icon ? (
                      <img src={t.icon} alt="" width={16} height={16} className="w-4 h-4 object-contain" loading="lazy" decoding="async" />
                    ) : (
                      <span className="w-4 h-4 rounded-[4px] border border-border-dark" aria-hidden="true" />
                    )}
                    {t.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
