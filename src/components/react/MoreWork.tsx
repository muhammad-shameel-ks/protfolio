import { useState } from "react";
import { projects } from "../../data/projects";
import { FEATURED_TITLES, CASE_STUDY_SLUGS } from "../../data/featured";

/** How many More Work rows show before "Show all". */
const INITIAL_COUNT = 5;

const moreWork = projects.filter(
  (project) => !FEATURED_TITLES.includes(project.title),
);

export default function MoreWork() {
  const [expanded, setExpanded] = useState(false);
  const listId = "more-work-list";
  const hiddenCount = Math.max(0, moreWork.length - INITIAL_COUNT);

  return (
    <div className="mt-12 md:mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-3">
        <h3 className="mono-label text-fg-muted">More work</h3>
        <a
          href="https://github.com/muhammad-shameel-ks"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:text-accent md:text-[12px]"
        >
          All repositories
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
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>

      <ul id={listId} className="grid md:grid-cols-2 md:gap-x-12">
        {moreWork.map((project, index) => {
          const slug = CASE_STUDY_SLUGS[project.title];
          const isExternal = !slug && project.link.startsWith("http");
          const isHidden = !expanded && index >= INITIAL_COUNT;
          return (
            <li
              key={project.title}
              className="border-b border-border/70"
              hidden={isHidden}
            >
              <a
                href={slug ? `/projects/${slug}` : project.link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="group flex items-baseline justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="text-[13.5px] font-medium text-fg transition-colors group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="ml-2 hidden font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg-faint sm:inline">
                    {project.kind ?? "Project"}
                  </span>
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 text-border-dark transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((value) => !value)}
          className="mono-label group mt-5 inline-flex items-center gap-2 border-b border-border-dark pb-0.5 text-fg transition-colors hover:border-accent hover:text-accent"
        >
          {expanded ? "Show fewer" : `Show all ${moreWork.length}`}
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
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}
