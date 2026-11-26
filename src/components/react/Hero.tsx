import { SITE } from "../../data/site";

const FACTS = [
  {
    label: "Now",
    value: "SpeeHive",
    detail: "Agentic Product Engineer · 136 merged PRs",
  },
  {
    label: "Agents",
    value: "Asana, Linear & Sanity",
    detail: "Built at SpeeHive",
  },
  {
    label: "Based",
    value: "Kerala, India",
    detail: "Remote · IST (UTC+5:30)",
  },
  {
    label: "Status",
    value: "Open to work",
    detail: "Remote roles & select projects",
    live: true,
  },
];

/**
 * Renders parts with a separator that never dangles at a line edge. Each part
 * after the first carries a leading separator; the row is shifted left by one
 * separator width inside an overflow-hidden wrapper, so a separator that lands
 * at the start of a line is clipped instead of shown.
 */
function SeparatedLine({
  parts,
  separator,
  className = "",
  separatorClassName = "",
  nowrap = true,
}: {
  parts: readonly string[];
  separator: string;
  className?: string;
  separatorClassName?: string;
  /** Keep each part on one line. Turn off where a part may be wider than its column. */
  nowrap?: boolean;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <span className="-ml-[1.6em] flex flex-wrap">
        {parts.map((part, index) => (
          <span key={part} className={nowrap ? "whitespace-nowrap" : "min-w-0"}>
            <span
              className={`inline-block w-[1.6em] text-center ${separatorClassName}`}
              aria-hidden="true"
            >
              {separator}
            </span>
            {index > 0 && <span className="sr-only">, </span>}
            {part}
          </span>
        ))}
      </span>
    </span>
  );
}

const STACK = ["TypeScript", "C# / .NET", "Flutter", "React", "K3s", "Agents"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-page pb-14 pt-12 md:pb-16 md:pt-16 lg:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <div
              className="hero-rise flex items-center gap-3.5"
              style={{ animationDelay: "0.05s" }}
            >
              <img
                src="/portrait.webp"
                alt="Portrait of Muhammad Shameel KS"
                width={88}
                height={88}
                fetchPriority="high"
                decoding="async"
                className="h-11 w-11 shrink-0 rounded-full border border-border object-cover object-[center_24%]"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-medium leading-tight text-fg">
                  Muhammad Shameel
                </p>
                <p className="mono-label mt-1 text-fg-muted">
                  <SeparatedLine
                    parts={["Agentic product engineer", "Palakkad, Kerala"]}
                    separator="·"
                  />
                </p>
              </div>
            </div>

            <h1
              className="hero-rise mt-10 font-sans text-[clamp(2.4rem,4.6vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg"
              style={{ animationDelay: "0.12s" }}
            >
              <span className="block">I build software</span>
              <span className="block font-display font-normal italic tracking-[-0.02em] text-accent">
                that has to work —
              </span>
              <span className="block font-display text-[0.86em] font-normal italic leading-[1.08] tracking-[-0.015em] text-accent">
                and the agents inside it.
              </span>
            </h1>

            <div
              className="hero-rise mt-7 border-t border-border pt-6"
              style={{ animationDelay: "0.24s" }}
            >
              <p className="max-w-[35rem] text-[15px] leading-[1.75] text-fg-muted">
                Currently at{" "}
                <a
                  href="https://speehive.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-fg underline decoration-border-dark underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  SpeeHive
                </a>
                , building PALnxt — an offline-first maritime maintenance
                platform used on vessels where the signal drops — and the
                Asana, Linear and Sanity agents the team runs alongside it.
                Previously KSDC and
                government tooling.
              </p>
            </div>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
              style={{ animationDelay: "0.32s" }}
            >
              <a href="#work" className="btn-primary group">
                View selected work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="btn-secondary"
                aria-describedby="hero-reply-time"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-fg transition-colors hover:text-accent"
              >
                GitHub
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-fg-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </a>
              <a
                href={SITE.resumePath}
                download={SITE.resumeFilename}
                className="text-[13px] text-fg-muted transition-colors hover:text-accent"
              >
                Résumé
              </a>
            </div>
            <p
              id="hero-reply-time"
              className="hero-rise mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-faint md:text-[11.5px]"
              style={{ animationDelay: "0.36s" }}
            >
              Replies within a day
            </p>

            <div
              className="hero-rise mt-8 flex items-start gap-x-2 font-mono text-[11px] uppercase leading-[1.8] tracking-[0.06em] text-fg-faint md:text-[11.5px]"
              style={{ animationDelay: "0.4s" }}
            >
              <span className="shrink-0 text-accent">Core stack</span>
              <SeparatedLine
                parts={STACK}
                separator="/"
                className="min-w-0 flex-1"
                separatorClassName="text-border-dark"
              />
            </div>
          </div>

          <div
            className="hero-rise min-w-0 lg:col-span-6"
            style={{ animationDelay: "0.22s" }}
          >
            <div className="w-full min-w-0 overflow-hidden border border-border bg-terminal text-[#e9e2d5]">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#d7cfc1]">
                    now.ts
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8e8778]">
                  TypeScript
                </span>
              </div>

              <pre className="max-w-full overflow-x-auto py-5 pl-4 pr-6 font-mono text-[10px] leading-[1.95] md:px-5 md:text-[12px]">
                <code>
                  <span className="text-[#8e8778]">
                    {"// a short, current readme"}
                  </span>
                  {"\n"}
                  <span className="text-[#e39772]">const</span>{" "}
                  <span className="text-[#f4f0e8]">now</span>{" "}
                  <span className="text-[#8e8778]">= {"{"}</span>
                  {"\n"}
                  {"  "}role:{" "}
                  <span className="text-[#e39772]">
                    &quot;Agentic Product Engineer&quot;
                  </span>
                  {","}
                  {"\n"}
                  {"  "}at:{" "}
                  <span className="text-[#e39772]">&quot;SpeeHive&quot;</span>
                  {","}
                  {"\n"}
                  {"  "}product:{" "}
                  <span className="text-[#e39772]">&quot;PALnxt&quot;</span>
                  {","}
                  {"\n"}
                  {"  "}agents:{" "}
                  <span className="text-[#e39772]">
                    &quot;Asana, Linear &amp; Sanity&quot;
                  </span>
                  {","}
                  {"\n"}
                  {"  "}problem:{" "}
                  <span className="text-[#e39772]">
                    &quot;Offline-first maritime maintenance&quot;
                  </span>
                  {","}
                  {"\n"}
                  {"  "}stack: [{" "}
                  <span className="text-[#e39772]">&quot;TS&quot;</span>,{" "}
                  <span className="text-[#e39772]">&quot;.NET&quot;</span>,{" "}
                  <span className="text-[#e39772]">&quot;Flutter&quot;</span>{" "}
                  ],
                  {"\n"}
                  {"  "}based:{" "}
                  <span className="text-[#e39772]">
                    &quot;Palakkad, Kerala&quot;
                  </span>
                  {","}
                  {"\n"}
                  {"  "}openTo:{" "}
                  <span className="text-[#e39772]">
                    &quot;remote product work&quot;
                  </span>
                  {","}
                  {"\n"}
                  <span className="text-[#8e8778]">{"}"} as const;</span>
                </code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#b9b0a1] transition-colors hover:text-accent-bright"
                >
                  github.com/muhammad-shameel-ks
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
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </a>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8778]">
                  IST · UTC+5:30
                </span>
              </div>
            </div>
          </div>
        </div>

        <dl
          className="hero-rise mt-12 grid grid-cols-2 gap-y-7 border-t border-border pt-6 md:mt-14 md:grid-cols-4 md:gap-y-0"
          style={{ animationDelay: "0.55s" }}
        >
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="md:border-l md:border-border md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <dt className="mono-label flex items-center gap-2 text-fg-faint">
                {fact.live && (
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-[14px] font-medium leading-snug text-fg">
                {fact.value}
              </dd>
              <dd className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">
                <SeparatedLine
                  parts={fact.detail.split(" · ")}
                  separator="·"
                  nowrap={false}
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
