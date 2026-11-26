import { SITE } from "../../data/site";

const LINKS = [
  { label: "GitHub", href: SITE.github, external: true },
  { label: "LinkedIn", href: SITE.linkedin, external: true },
  { label: "Email", href: `mailto:${SITE.email}`, external: false },
  { label: "Résumé", href: SITE.resumePath, external: false },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-terminal text-[#b9b0a1]">
      <div className="container-page py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[26px] leading-none tracking-[-0.01em] text-[#f4f0e8]">
              Muhammad Shameel
            </p>
            <p className="mono-label mt-2.5 text-[#8e8778]">
              Agentic product engineer · Palakkad, Kerala
            </p>
          </div>

          <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-7 gap-y-2">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#d7cfc1] transition-colors hover:text-accent-bright"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-[11px] md:flex-row md:items-center">
          <p className="text-[#8e8778]">
            © {new Date().getFullYear()} Muhammad Shameel KS
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/minimal" className="text-[#8e8778] transition-colors hover:text-[#f4f0e8]">
              Minimal version
            </a>
            <a href="/privacy" className="text-[#8e8778] transition-colors hover:text-[#f4f0e8]">
              Privacy
            </a>
            <a href="/sitemap.xml" className="text-[#8e8778] transition-colors hover:text-[#f4f0e8]">
              Sitemap
            </a>
            <span className="hidden text-[#8e8778] sm:inline" aria-hidden="true">
              /
            </span>
            <span className="text-[#8e8778]">
              Built with Astro. Set in Instrument Serif and IBM Plex.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
