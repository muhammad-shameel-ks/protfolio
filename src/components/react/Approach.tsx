import SectionHeading from "./SectionHeading";

const PRINCIPLES = [
  {
    number: "01",
    title: "Start with the constraint",
    body: "The database, the network, the deadline. Design follows what cannot move; everything else is a trade-off worth naming.",
  },
  {
    number: "02",
    title: "Automate the repeatable",
    body: "Do it twice by hand, write it down the third time. Automate it when the cost of repeating it becomes real.",
  },
  {
    number: "03",
    title: "Leave it legible",
    body: "Code and infrastructure should make sense to the next person — including me in six months. Clever is expensive to maintain.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="border-t border-border bg-surface-warm">
      <div className="container-page section-pad">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <SectionHeading
              number="03"
              eyebrow="Approach"
              title={
                <>
                  AI is part of the toolchain.{" "}
                  <span className="font-display font-normal italic text-accent">
                    Judgment is still the job.
                  </span>
                </>
              }
            />
          </div>

          <div className="md:col-span-5 md:pt-1">
            <p className="max-w-xl text-[17px] font-light leading-[1.6] text-fg md:text-[19px]">
              I use agents for the unglamorous middle: reading unfamiliar code,
              drafting tests, wiring an API, chasing a failing build.
              Architecture, product decisions, debugging, and the final review
              stay with me.
            </p>
            <p className="mt-4 max-w-xl text-[13.5px] leading-[1.75] text-fg-muted">
              It is a multiplier when the problem is legible. It is not a
              substitute for understanding the system — and it is never the
              reason to skip the reading.
            </p>
          </div>
        </div>

        <ol
          className="mt-10 grid border-t border-border md:mt-16 md:grid-cols-3"
          aria-label="Working principles"
        >
          {PRINCIPLES.map((principle) => (
            <li
              key={principle.number}
              className="border-b border-border py-6 md:border-b-0 md:border-l md:px-8 md:py-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <span
                className="font-mono text-[11px] tracking-[0.12em] text-accent"
                aria-hidden="true"
              >
                {principle.number}
              </span>
              <h3 className="mt-3 text-[15px] font-medium text-fg">
                {principle.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-fg-muted">
                {principle.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
