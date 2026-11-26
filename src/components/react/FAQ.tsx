import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

export interface FAQItem {
  q: string;
  a: string;
}

export const HIRE_FAQS: FAQItem[] = [
  {
    q: "What do you build?",
    a: "Production web and mobile software, usually with a backend and some automation behind it. Recently: a maritime maintenance platform at SpeeHive, an e-commerce store running on real orders, and inventory tooling for retail outlets. I also build AI agents when a workflow genuinely needs one.",
  },
  {
    q: "How do you use AI in your workflow?",
    a: "As part of the toolchain, not as a personality. I use agents for the repetitive middle — reading an unfamiliar codebase, drafting tests, wiring an API, chasing a failing build — and keep architecture, product decisions, debugging, and the final review. It helps most when the problem is well-defined.",
  },
  {
    q: "What is the Asana Coding Agent?",
    a: "An agent built for the development workflow at SpeeHive. It retrieves repositories, works on code, and updates Asana tasks automatically. It connects to Asana over MCP with OAuth or a personal access token, so the agent can read tasks and take actions. The agent is internal to SpeeHive, so there is no public repo; the case study documents the workflow.",
  },
  {
    q: "What is the Linear AI Agent?",
    a: "An agent I built at SpeeHive that lives inside Linear. It responds to AgentSession webhooks, reads issues, updates their status, and writes AgentActivity entries back to the session so every step is visible to the team. It runs as an OpenAI-compatible tool-calling loop on Cloudflare Workers. The public repo is a demo of that loop with weather and local-time tools; the workspace tools are in the internal work version. The case study and source are linked from the work section.",
  },
  {
    q: "Will you work with my existing stack?",
    a: "Usually, yes. I work with TypeScript, React, Next.js, Node.js, Python, Flutter, Astro, .NET, Supabase, PostgreSQL, MySQL, and SQL Server. For AI work: OpenAI tool calling, MCP, n8n, and Cloudflare Workers. If the stack is infrastructure-heavy, Docker, K3s, Tailscale, and Linux are familiar ground. If it is a genuine mismatch, I will say so early.",
  },
  {
    q: "Are you available for remote work?",
    a: "Yes. I am in Palakkad, Kerala (IST, UTC+5:30), and work async with overlapping hours for EU/MENA and US East mornings. You get access to the repo and the deployment, not just screenshots. I reply within a day.",
  },
];

function FAQRow({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-border first:border-t">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex w-full items-baseline gap-4 py-5 text-left"
        >
          <span className="w-5 shrink-0 font-mono text-[10px] tracking-[0.1em] text-fg-faint transition-colors group-hover:text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1 text-[14.5px] font-medium leading-snug text-fg transition-colors group-hover:text-accent">
            {item.q}
          </span>
          <span
            className={`mt-0.5 shrink-0 text-fg-muted transition-transform duration-300 ${
              isOpen ? "rotate-45 text-accent" : ""
            }`}
            aria-hidden="true"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[38rem] pb-6 pl-9 pr-8 text-[13px] leading-[1.75] text-fg-muted">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ items = HIRE_FAQS }: { items?: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section id="faq" className="border-t border-border">
      <div className="container-page section-pad">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <SectionHeading
              number="07"
              eyebrow="FAQ"
              title="Questions, answered."
              description={
                <>
                  The short answers. If yours is not here,{" "}
                  <a href="#contact" className="text-link">
                    write to me
                  </a>{" "}
                  — I reply within a day.
                </>
              }
            />

            {/* Mobile: the questions are opt-in to keep the page short. Always shown from md up. */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="faq-list"
              onClick={() => setMobileOpen((open) => !open)}
              className="mono-label mt-5 inline-flex min-h-11 items-center gap-2 border-b border-border-dark text-fg transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              {mobileOpen ? "Hide the FAQ" : "Read the FAQ"}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${mobileOpen ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
          </div>

          <div
            id="faq-list"
            className={`md:col-span-7 md:col-start-6 md:block ${
              mobileOpen ? "block" : "hidden"
            }`}
          >
            {items.map((item, index) => (
              <FAQRow
                key={item.q}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
