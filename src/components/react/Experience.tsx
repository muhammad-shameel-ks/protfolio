import SectionHeading from "./SectionHeading";
import { SITE } from "../../data/site";

const ROLES = [
  {
    period: "May 2026 — Present",
    current: true,
    role: "Agentic Product Engineer",
    company: "SpeeHive",
    location: "Palakkad, Kerala",
    summary:
      "Product engineering and agentic tooling for a production maritime maintenance platform.",
    points: [
      "Ship PALnxt across three codebases: a Flutter crew app, .NET/C# services, and a React/TypeScript web console.",
      "Built the offline-first core — a 100 MB read cache with staleness limits and a capture queue that replays when the signal returns.",
      "Own mobile CI/CD: per-environment Flutter flavours, self-hosted macOS runners, iOS signing, Firebase App Distribution, and auto-versioned releases.",
      "Designed the .NET vessel-group domain and QDMS documents module: migrations, tenant isolation, audit trails, document locking, and change requests.",
      "Built the agentic layer: an Asana coding agent, a tool-calling Linear agent on Cloudflare Workers, and a Sanity browser agent for spec QA.",
      "Rewrote legacy .NET and Angular tools as modern Next.js applications, including an internal expense tracker.",
    ],
  },
  {
    period: "Nov 2025 — Jan 2026",
    current: false,
    role: "Software Developer",
    company: "KSDC for SC/ST",
    location: "Thrissur, Kerala",
    summary:
      "Database and migration work for a Kerala government agency.",
    points: [
      "Resolved database and migration issues across .NET and MySQL systems.",
      "Diagnosed and fixed migration-related data problems, restoring accuracy for live records.",
      "Built the KSDC Smart Helper — SQL tooling and an EMI/GST calculator used daily by non-technical staff.",
    ],
  },
];

const EDUCATION = {
  period: "2022 — 2027 (expected)",
  role: "BSc Computer Science",
  company: "St Thomas College, Thrissur",
  detail: "University of Calicut",
  note: "Built Scentence and a self-hosted K3s cluster while finishing the degree.",
};

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="container-page section-pad">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            number="04"
            eyebrow="Experience"
            title="A short record of the work."
            className="flex-1"
          />
          <a
            href={SITE.resumePath}
            download={SITE.resumeFilename}
            className="group inline-flex shrink-0 items-center gap-2 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-accent md:mb-1"
          >
            Full résumé (PDF)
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
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            >
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
          </a>
        </div>

        <div className="mt-10 md:mt-12">
          {ROLES.map((job) => (
            <article
              key={job.company}
              className="grid gap-5 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-11"
            >
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-fg-muted">
                  {job.period}
                  {job.current && (
                    <>
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span className="sr-only">Current role</span>
                    </>
                  )}
                </div>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
                  {job.location}
                </p>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-[19px] font-medium leading-snug tracking-[-0.01em] text-fg md:text-[21px]">
                  {job.role}
                  <span className="text-fg-faint"> · </span>
                  <span className="text-accent">{job.company}</span>
                </h3>
                <p className="mt-1.5 max-w-2xl text-[13.5px] leading-[1.65] text-fg-muted">
                  {job.summary}
                </p>

                <ul className="mt-5 grid gap-x-8 gap-y-2 md:grid-cols-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-[12.5px] leading-[1.65] text-fg-muted"
                    >
                      <span
                        className="mt-[9px] h-px w-2.5 shrink-0 bg-border-dark"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <article className="grid gap-5 border-t border-border py-7 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-fg-muted">
                {EDUCATION.period}
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
                {EDUCATION.detail}
              </p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-[17px] font-medium leading-snug text-fg">
                {EDUCATION.role}
                <span className="text-fg-faint"> · </span>
                <span className="text-fg-muted">{EDUCATION.company}</span>
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.65] text-fg-muted">
                {EDUCATION.note}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
