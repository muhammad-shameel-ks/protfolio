import type { ReactNode } from "react";
import { projects } from "../../data/projects";
import type { Project } from "../../data/projects";
import { FEATURED_TITLES, CASE_STUDY_SLUGS } from "../../data/featured";
import SectionHeading from "./SectionHeading";

const PROJECT_ROLES: Record<string, string> = {
  PALnxt: "Agentic product engineer · SpeeHive",
  "Agentic layer at SpeeHive": "Built at SpeeHive",
  Scentence: "Design & build · client work",
  "Stock Salt": "Design & build · side project",
};

const featured = FEATURED_TITLES.map((title) =>
  projects.find((project) => project.title === title),
).filter((project): project is Project => Boolean(project));

const AGENT_LANES: { name: string; steps: string[]; internal?: boolean }[] = [
  { name: "Asana agent", steps: ["repo", "edit", "task"] },
  { name: "Linear agent", steps: ["webhook", "tools", "AgentActivity"] },
  { name: "Sanity agent", steps: ["spec", "browser", "QA"], internal: true },
];

/** Static three-lane diagram of the SpeeHive AI layer, drawn with existing tokens. */
function AgentLoopFigure() {
  return (
    <figure className="mb-7 border border-border bg-surface">
      <ol className="divide-y divide-border">
        {AGENT_LANES.map((lane) => (
          <li key={lane.name} className="px-4 py-3.5">
            <p className="mono-label flex items-center gap-2 text-fg-muted">
              {lane.name}
              {lane.internal && (
                <span className="rounded-[2px] border border-border-dark px-1.5 py-px text-fg-muted">
                  Internal
                </span>
              )}
            </p>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
              {lane.steps.map((step, index) => (
                <span key={step} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <svg
                      width="14"
                      height="8"
                      viewBox="0 0 14 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      aria-hidden="true"
                      className="text-border-dark"
                    >
                      <path d="M0 4h12.5" />
                      <path d="m9.5 1 3 3-3 3" />
                    </svg>
                  )}
                  <span className="rounded-[2px] border border-border-dark bg-bg px-2 py-1 font-mono text-[12.5px] leading-none text-fg">
                    {step}
                  </span>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="mono-label flex items-center gap-2 border-t border-border px-4 py-2.5 text-fg-muted">
        <span
          className="inline-block h-1 w-1 rounded-full bg-accent"
          aria-hidden="true"
        />
        Three agents · one workflow
      </figcaption>
    </figure>
  );
}

function OutboundLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg-muted transition-colors hover:text-accent"
    >
      {label}
      <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const slug = CASE_STUDY_SLUGS[project.title];
  const primaryHref = slug ? `/projects/${slug}` : project.link;
  const isExternal = !slug && project.link.startsWith("http");
  const linkLabel = project.link.includes("github.com")
    ? "View on GitHub"
    : "Visit site";
  const role = PROJECT_ROLES[project.title];

  return (
    <article className="group border-t border-border">
      <div className="grid gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-11">
        <div className="md:col-span-1">
          <span className="mono-label text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="md:col-span-6 md:flex md:flex-col">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-sans text-[clamp(1.45rem,2.3vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-fg">
              {project.title}
            </h3>
            {project.isLive && (
              <span className="mono-label inline-flex items-center gap-1.5 text-accent">
                <span
                  className="inline-block h-1 w-1 rounded-full bg-accent"
                  aria-hidden="true"
                />
                Live
              </span>
            )}
            {project.isWip && (
              <span className="mono-label text-fg-faint">In progress</span>
            )}
          </div>

          <p className="mt-2 font-mono text-[13px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
            {project.kind ? `${project.kind} · ` : ""}
            {project.subtitle}
          </p>
          {role && (
            <p className="mt-1 font-mono text-[13px] uppercase tracking-[0.1em] text-fg-muted">
              {role}
            </p>
          )}

          <p className="mt-4 max-w-[36rem] text-[13.5px] leading-[1.7] text-fg-muted">
            {project.description}
          </p>

          {project.tags.length > 0 && (
            // Each tag carries a leading "/"; the list is shifted left by one
            // separator width inside an overflow-hidden wrapper, so a slash that
            // starts a wrapped line is clipped rather than left dangling.
            <div className="mt-5 overflow-hidden">
              <ul
                className="-ml-[1.6em] flex flex-wrap items-center gap-y-1 font-mono text-[13px] uppercase tracking-[0.08em] text-fg-muted"
                aria-label="Technologies"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag.name}
                    className="whitespace-nowrap"
                  >
                    <span
                      className="inline-block w-[1.6em] text-center text-border-dark"
                      aria-hidden="true"
                    >
                      /
                    </span>
                    {tag.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-auto md:pt-6">
            {slug && (
              <a
                href={`/projects/${slug}`}
                className="group/link inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg transition-colors hover:text-accent"
              >
                Read case study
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
                  className="transition-transform duration-200 group-hover/link:translate-x-0.5"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
            )}
            {project.links && project.links.length > 0 ? (
              project.links.map((link) =>
                link.href.startsWith("http") ? (
                  <OutboundLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                  />
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    className="group/link inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg transition-colors hover:text-accent"
                  >
                    {link.label}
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
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </a>
                ),
              )
            ) : (
              <OutboundLink href={project.link} label={linkLabel} />
            )}
          </div>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          {project.screenshot ? (
            <a
              href={primaryHref}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              className="block"
              aria-label={`Open ${project.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden border border-border bg-surface">
                <img
                  src={project.screenshot}
                  alt={`${project.title} — ${project.subtitle}`}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="mono-label text-fg-faint">
                  {project.isLive
                    ? "In production"
                    : (project.kind ?? "Project")}
                </span>
                <span className="mono-label text-fg-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </a>
          ) : (
            <div className="md:flex md:h-full md:flex-col">
              {project.figure === "agent-loop" && <AgentLoopFigure />}
              <div className="border-l border-accent/60 pl-4 md:flex md:flex-1 md:flex-col">
                <p className="mono-label text-fg-faint">Technical notes</p>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights
                    .slice(0, project.figure ? 3 : 4)
                    .map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-[12px] leading-[1.55] text-fg-muted"
                      >
                        <span
                          className="mt-[7px] h-px w-2.5 shrink-0 bg-accent/70"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                </ul>
                {project.result && (
                  <div className="mt-6 border-t border-border pt-4 md:mt-auto">
                    <p className="mono-label text-accent">Result</p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-fg-muted">
                      {project.result}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectList({
  children,
}: {
  /** The More Work island, passed in from the page so it can hydrate on its own. */
  children?: ReactNode;
}) {
  return (
    <section id="work" className="border-t border-border">
      <div className="container-page section-pad">
        <SectionHeading
          number="01"
          eyebrow="Selected work"
          title={
            <>
              Software that is{" "}
              <span className="font-display font-normal italic text-accent">
                in use.
              </span>
            </>
          }
          description="Four pieces of work in use: the PALnxt platform, the agents the SpeeHive team works with, a live client store, and a real-time inventory tool. Each with the constraint, the part I owned, and the detail that mattered."
        />

        <div className="mt-10 md:mt-12">
          {featured.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>

        {children}
      </div>
    </section>
  );
}
