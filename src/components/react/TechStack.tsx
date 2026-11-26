import SectionHeading from "./SectionHeading";

const GROUPS = [
  {
    label: "Languages & frameworks",
    tools: [
      "TypeScript",
      "React",
      "Next.js",
      "Astro",
      "Flutter",
      "Dart",
      "C# / .NET",
      "Python",
      "Rust (working knowledge)",
    ],
  },
  {
    label: "Data",
    tools: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Supabase",
      "PocketBase",
    ],
  },
  {
    label: "AI & automation",
    tools: [
      "OpenAI API",
      "Tool calling",
      "MCP",
      "Agent workflows",
      "n8n",
      "Cloudflare Workers",
    ],
  },
  {
    label: "Infrastructure",
    tools: [
      "Docker",
      "Kubernetes / K3s",
      "GitHub Actions",
      "Tailscale",
      "Linux",
      "Cloudflare",
    ],
  },
];

const ALL_TOOLS = GROUPS.flatMap((group) => group.tools);

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-border">
      <div className="container-page section-pad">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeading
              number="06"
              eyebrow="Stack"
              title={
                <>
                  The tools I{" "}
                  <span className="font-display font-normal italic text-accent">
                    reach for.
                  </span>
                </>
              }
              description="Not an exhaustive list. These are the ones I have used to ship and maintain software that stayed online."
            />
          </div>

          <div className="md:col-span-7">
            {/* Mobile: one compact block. The grouped list takes over from md up. */}
            <p className="border-y border-border py-5 text-[13px] leading-[1.85] text-fg-muted md:hidden">
              {ALL_TOOLS.join(", ")}
            </p>

            <dl className="hidden border-t border-border md:block">
              {GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 border-b border-border py-5 sm:grid-cols-[10.5rem_1fr] sm:gap-6"
                >
                  <dt className="mono-label pt-0.5 text-fg-faint">
                    {group.label}
                  </dt>
                  <dd className="flex flex-wrap items-baseline">
                    {group.tools.map((tool, index) => (
                      <span
                        key={tool}
                        className="text-[13px] leading-[1.9] text-fg-muted"
                      >
                        {tool}
                        {index < group.tools.length - 1 && (
                          <span
                            className="mx-2 text-border-dark"
                            aria-hidden="true"
                          >
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[12px] leading-[1.7] text-fg-faint">
              I pick the tool for the constraint, not the trend. If a simpler
              stack will hold, I use the simpler stack.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
