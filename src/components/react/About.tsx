import SectionHeading from "./SectionHeading";

const CAPABILITIES = [
  {
    number: "01",
    title: "Product engineering",
    body: "Web and mobile products, end to end. TypeScript, React, .NET, Flutter, and the database underneath.",
  },
  {
    number: "02",
    title: "AI & automation",
    body: "Tool-calling agents, MCP integrations, and workflows that remove repetitive work in production.",
  },
  {
    number: "03",
    title: "Infrastructure",
    body: "CI/CD, containers, and a self-hosted K3s cluster. I like knowing what happens after the push.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-border">
      <div className="container-page section-pad">
        <SectionHeading
          number="02"
          eyebrow="About"
          title="I learned by taking things apart."
        />

        <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="space-y-4 md:col-span-7">
            <p className="text-[15px] leading-[1.75] text-fg-muted md:text-base">
              I didn&rsquo;t start with a computer science degree. I started
              with a second-hand laptop, a lot of reinstalls, and Arch Linux.
              Learning how the machine actually worked was more interesting
              than following a tutorial, so I kept going.
            </p>
            <p className="text-[15px] leading-[1.75] text-fg-muted md:text-base">
              That eventually meant writing my own desktop setup — Barchy
              Reborn, a leaner take on Omarchy — and then moving from
              configuring systems to building the software that runs on them. I
              still daily-drive Arch and Hyprland. It is a useful reminder that
              the layer below the app is also software.
            </p>
            <p className="text-[15px] leading-[1.75] text-fg-muted md:text-base">
              At SpeeHive I work on{" "}
              <span className="text-fg">PALnxt</span>, a production maritime
              maintenance platform spanning Flutter, .NET, and React. At KSDC I
              fixed database and migration problems in government systems and
              built a SQL tool that staff still use. Most of what I know came
              from working on systems that had to keep running.
            </p>

            <div className="mt-8 border-t border-border pt-5">
              <p className="mono-label text-fg-faint">Working notes</p>
              <dl className="mt-3 grid gap-x-8 gap-y-2 text-[12.5px] leading-relaxed sm:grid-cols-2">
                <div className="flex gap-2">
                  <dt className="text-fg-muted">Daily driver</dt>
                  <dd className="text-fg-faint">Arch Linux, Hyprland</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-fg-muted">Self-hosted</dt>
                  <dd className="text-fg-faint">K3s, PocketBase, Pi-hole</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-fg-muted">Editor</dt>
                  <dd className="text-fg-faint">Neovim, mostly</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-fg-muted">Based in</dt>
                  <dd className="text-fg-faint">Palakkad, Kerala</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <figure className="max-w-[230px]">
              <div className="border border-border bg-paper-deep p-1.5">
                <img
                  src="/portrait.webp"
                  alt="Muhammad Shameel in Palakkad"
                  width={230}
                  height={288}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[center_28%]"
                />
              </div>
              <figcaption className="mono-label mt-2 flex items-center justify-between gap-3 text-fg-faint">
                <span>Palakkad, Kerala</span>
                <span>2026</span>
              </figcaption>
            </figure>
            <p className="mt-7 max-w-[17rem] border-l border-accent/60 pl-4 text-[12.5px] leading-[1.7] text-fg-muted">
              I prefer small teams, clear constraints, and software that can be
              explained in a sentence.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="mono-label border-b border-border pb-3 text-fg-faint">
            What I work on
          </h3>
          <ul className="grid md:grid-cols-3">
            {CAPABILITIES.map((item) => (
              <li
                key={item.number}
                className="border-b border-border py-5 md:border-b-0 md:border-l md:px-8 md:pb-2 md:pt-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] tracking-[0.12em] text-accent">
                    {item.number}
                  </span>
                  <h4 className="text-[15px] font-medium text-fg">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-2 text-[13px] leading-[1.65] text-fg-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
