import { SITE } from "../data/site";

/** Desktop primary links. The rest of the sections sit under "More". */
const NAV = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

const NAV_MORE = [
  { label: "Approach", href: "/#approach" },
  { label: "Infrastructure", href: "/#infra" },
  { label: "Stack", href: "/#stack" },
  { label: "FAQ", href: "/#faq" },
];

/** Mobile menu: every main section, in page order. */
const NAV_ALL = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
  { label: "Experience", href: "/#experience" },
  { label: "Infrastructure", href: "/#infra" },
  { label: "Stack", href: "/#stack" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const MOBILE_EXTRA = [
  { label: "Email", href: `mailto:${SITE.email}`, external: false },
  { label: "GitHub", href: SITE.github, external: true },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/90 backdrop-blur-md">
      <div className="container-page flex h-[60px] items-center justify-between gap-3 md:gap-6">
        <a
          href="/"
          className="group flex min-w-0 items-baseline gap-3"
          aria-label="Muhammad Shameel — home"
        >
          <span className="whitespace-nowrap font-display text-[20px] leading-none tracking-[-0.01em] text-fg transition-colors group-hover:text-accent md:text-[22px]">
            Muhammad Shameel
          </span>
          <span className="mono-label hidden whitespace-nowrap text-fg-faint xl:inline">
            Agentic product engineer
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mono-label -my-2 py-2 text-fg-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
          <details className="relative" data-site-menu>
            <summary className="mono-label -my-2 flex cursor-pointer list-none items-center gap-1.5 py-2 text-fg-muted transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              More
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="site-more-chevron transition-transform duration-200"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="absolute right-0 top-full mt-3 min-w-[12rem] border border-border bg-bg py-1.5 shadow-[0_12px_24px_-18px_rgba(23,21,18,0.35)]">
              {NAV_MORE.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mono-label block px-4 py-2.5 text-fg-muted transition-colors hover:bg-surface hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 md:gap-4">
          <a
            href={`mailto:${SITE.email}`}
            className="mono-label hidden transition-colors hover:text-accent lg:inline-flex"
          >
            Email
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="mono-label hidden transition-colors hover:text-accent lg:inline-flex"
          >
            GitHub
          </a>
          <a
            href={SITE.resumePath}
            download={SITE.resumeFilename}
            className="group inline-flex items-center gap-1.5 border-b border-border-dark pb-0.5 font-mono text-[12.5px] uppercase tracking-[0.08em] text-fg sm:text-[13px] sm:tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
          >
            Résumé
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="hidden transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            aria-label={`Email ${SITE.email}`}
            className="-my-2 inline-flex h-8 w-8 items-center justify-center text-fg-muted transition-colors hover:text-accent lg:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="1.5" />
              <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
            </svg>
          </a>

          <details className="site-menu lg:hidden" data-site-menu>
            <summary className="mono-label -my-2 flex cursor-pointer list-none items-center gap-2 py-2 tracking-[0.1em] sm:tracking-[0.16em] text-fg-muted transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              <span className="site-menu-label-closed">Menu</span>
              <span className="site-menu-label-open">Close</span>
              <span
                className="site-menu-icon relative block h-[9px] w-3.5"
                aria-hidden="true"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-current transition-transform duration-200" />
                <span className="absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-200" />
              </span>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute inset-x-0 top-full border-b border-border bg-bg shadow-[0_12px_24px_-18px_rgba(23,21,18,0.35)]"
            >
              <ul className="container-page max-h-[calc(100dvh-60px)] overflow-y-auto py-2">
                {NAV_ALL.map((item) => (
                  <li key={item.href} className="border-b border-border/70">
                    <a
                      href={item.href}
                      className="flex items-center justify-between py-3.5 text-[15px] font-medium text-fg transition-colors hover:text-accent"
                    >
                      {item.label}
                      <span className="mono-label text-fg-faint" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
                {MOBILE_EXTRA.map((item) => (
                  <li key={item.label} className="border-b border-border/70">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="flex items-center justify-between py-3.5 text-[15px] font-medium text-fg transition-colors hover:text-accent"
                    >
                      {item.label}
                      <span
                        className="mono-label text-fg-faint"
                        aria-hidden={item.external ? "true" : undefined}
                      >
                        {item.external ? "↗" : SITE.email}
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={SITE.resumePath}
                    download={SITE.resumeFilename}
                    className="flex items-center justify-between py-3.5 text-[15px] font-medium text-fg transition-colors hover:text-accent"
                  >
                    Résumé
                    <span className="mono-label text-fg-faint" aria-hidden="true">
                      PDF
                    </span>
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
