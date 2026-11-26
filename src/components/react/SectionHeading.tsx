import type { ReactNode } from "react";

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  headingClassName?: string;
}

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className = "",
  headingClassName = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-6 border-b border-border pb-3.5">
        <div className="flex items-baseline gap-3.5">
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent">
            {number}
          </span>
          <span className="mono-label text-fg-muted">{eyebrow}</span>
        </div>
        <span
          className="hidden h-1 w-1 rounded-full bg-border-dark sm:block"
          aria-hidden="true"
        />
      </div>

      <h2
        className={`mt-7 max-w-3xl font-sans text-[clamp(1.95rem,4vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-fg ${headingClassName}`}
      >
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-fg-muted md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
