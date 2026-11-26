import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Capability = {
  title: string;
  desc: string;
  stack: string[];
  proof: { label: string; href: string };
};

const capabilities: Capability[] = [
  {
    title: "AI agents",
    desc: "Agents that read context, call tools and finish the task, wired into the tools a team already uses: Linear, Asana, browsers, internal APIs.",
    stack: ["Tool calling", "MCP", "OpenAI", "Cloudflare Workers"],
    proof: { label: "Linear AI Agent", href: "/projects/linear-ai-agent" },
  },
  {
    title: "Automation",
    desc: "Repetitive human workflows replaced with webhooks, queues and background jobs, so people stop copy-pasting between systems.",
    stack: ["n8n", "Webhooks", "REST APIs", "Background jobs"],
    proof: { label: "Asana Coding Agent", href: "/projects/asana-coding-agent" },
  },
  {
    title: "AI applications",
    desc: "Products where the model is one feature among many, not the whole pitch. Real users, real data, real edge cases.",
    stack: ["Next.js", "TypeScript", "Supabase", "Python"],
    proof: { label: "SpeeHive Social", href: "/projects/speehive-social" },
  },
  {
    title: "Full-stack products",
    desc: "Schema, API, UI and deploy, on web and mobile. I take a feature from a migration file to a release build.",
    stack: ["React", "Flutter", ".NET", "PostgreSQL"],
    proof: { label: "Scentance", href: "/projects/scentance" },
  },
];

export default function WhatIBuild() {
  return (
    <section
      id="what-i-build"
      className="px-6 md:px-12 lg:px-20 py-20 md:py-28 border-y border-border/70"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end mb-12 md:mb-16">
          <div className="md:col-span-7">
            <span className="font-[Silkscreen] text-[12px] tracking-widest uppercase text-accent">
              What I build
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-fg mt-3"
            >
              Software that takes work <span className="text-accent">off people's plates.</span>
            </motion.h2>
          </div>
          <p className="md:col-span-5 text-fg-muted text-base font-light leading-relaxed">
            Four kinds of work, each backed by something I've shipped. Click through to the project behind it.
          </p>
        </div>

        <ol className="border-t border-fg/80">
          {capabilities.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-border"
            >
              <a
                href={c.proof.href}
                className="group isolate grid grid-cols-[2.5rem_1fr] md:grid-cols-12 gap-x-4 md:gap-x-10 gap-y-3 py-7 md:py-9 relative focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                {/* hover wash */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -inset-x-4 md:-inset-x-6 bg-surface-warm opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-lg"
                />

                <span className="font-mono text-xs text-fg-faint pt-2 md:col-span-1 group-hover:text-accent transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-fg md:col-span-3 leading-tight">
                  {c.title}
                </h3>

                <div className="col-start-2 md:col-start-auto md:col-span-5">
                  <p className="text-sm md:text-[15px] text-fg-muted leading-relaxed">{c.desc}</p>
                  <p className="mt-3 font-mono text-[11px] text-fg-faint tracking-tight">
                    {c.stack.join("  /  ")}
                  </p>
                </div>

                <span className="col-start-2 md:col-start-auto md:col-span-3 md:justify-self-end self-start whitespace-nowrap inline-flex items-center gap-1.5 text-xs font-medium text-fg md:pt-1.5">
                  <span className="text-fg-faint md:hidden">See</span>
                  <span className="underline decoration-border-dark underline-offset-4 group-hover:decoration-accent transition-colors">
                    {c.proof.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-fg-faint group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
