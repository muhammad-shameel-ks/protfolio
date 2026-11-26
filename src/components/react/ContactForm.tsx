import type React from "react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "../../data/site";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action: string;
          callback: (token: string) => void;
        },
      ) => string;
      reset: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITEKEY =
  import.meta.env.PUBLIC_TURNSTILE_SITEKEY ??
  "0x4AAAAAAEX5zQKd01A7oVgm";

const CONTACT_ROWS = [
  {
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "muhammad-shameel-k-s",
    href: SITE.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "muhammad-shameel-ks",
    href: SITE.github,
    external: true,
  },
  {
    label: "Phone",
    value: SITE.phone,
    href: SITE.phoneHref,
    external: false,
  },
  {
    label: "Location",
    value: SITE.location,
    href: null,
    external: false,
  },
];

export default function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "rateLimited"
  >("idle");
  const [retryAfter, setRetryAfter] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    _honeypot: "",
  });
  const turnstileRef = useRef<HTMLDivElement>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileWidgetId, setTurnstileWidgetId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (!TURNSTILE_SITEKEY || !turnstileRef.current || window.turnstile) return;
    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => {
      if (turnstileRef.current && window.turnstile) {
        const id = window.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITEKEY,
          action: "contact",
          callback: (token: string) => setTurnstileToken(token),
        });
        setTurnstileWidgetId(id);
      }
    };
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (status !== "rateLimited" || retryAfter <= 0) return;
    const id = setTimeout(() => {
      setRetryAfter((r) => Math.max(0, r - 1));
    }, 1000);
    return () => clearTimeout(id);
  }, [status, retryAfter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          "cf-turnstile-response": turnstileToken,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        if (res.status === 429) {
          setRetryAfter(Number(data?.retryAfter) || 30);
          setStatus("rateLimited");
          if (turnstileWidgetId && window.turnstile) {
            window.turnstile.reset(turnstileWidgetId);
          }
          return;
        }
        throw new Error(data?.error || "Failed to submit");
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "", _honeypot: "" });
      setTurnstileToken(null);
      if (turnstileWidgetId && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId);
      }
      setTimeout(() => {
        window.location.href = "/thanks";
      }, 900);
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      if (turnstileWidgetId && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId);
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-terminal text-[#f4f0e8]"
    >
      <div className="container-page section-pad">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3.5">
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent-bright">
                08
              </span>
              <span className="mono-label text-[#8e8778]">Contact</span>
            </div>

            <h2 className="mt-7 max-w-xl font-sans text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#f4f0e8]">
              Start a{" "}
              <span className="font-display font-normal italic text-accent-bright">
                conversation.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-[14px] leading-[1.75] text-[#b9b0a1]">
              Have a project, a role, or a problem worth solving? Tell me what
              you are working on. I read every message and reply within a day.
            </p>

            <dl className="mt-10 border-t border-white/10">
              {CONTACT_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-white/10 py-3.5"
                >
                  <dt className="mono-label text-[#8e8778]">{row.label}</dt>
                  <dd className="min-w-0">
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noreferrer" : undefined}
                        className="group inline-flex min-w-0 items-baseline gap-2 text-[13.5px] text-[#f4f0e8] transition-colors hover:text-accent-bright"
                      >
                        <span className="truncate">{row.value}</span>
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
                          className="shrink-0 text-[#8e8778] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-bright"
                        >
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </a>
                    ) : (
                      <span className="text-[13.5px] text-[#b9b0a1]">
                        {row.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={SITE.resumePath}
              download={SITE.resumeFilename}
              className="group mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#d7cfc1] transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              Download résumé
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

          <div className="lg:col-span-7">
            <div className="bg-paper p-5 text-fg sm:p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <span className="mono-label text-fg-muted">New message</span>
                <span className="mono-label text-fg-faint">
                  Reply within a day
                </span>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex min-h-[400px] flex-col justify-center py-8"
                    aria-live="polite"
                  >
                    <span className="flex h-12 w-12 items-center justify-center border border-accent text-accent">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m5 12 4.5 4.5L19 6.5" />
                      </svg>
                    </span>
                    <h3 className="mt-7 font-sans text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-fg">
                      Message sent.
                    </h3>
                    <p className="mt-3 max-w-sm text-[13.5px] leading-[1.7] text-fg-muted">
                      Thank you. I will read it properly and reply within a day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-8 self-start border-b border-border-dark pb-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : status === "error" ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex min-h-[400px] flex-col justify-center py-8"
                    aria-live="polite"
                  >
                    <span className="flex h-12 w-12 items-center justify-center border border-accent text-accent">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 8v5" />
                        <path d="M12 17h.01" />
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                    </span>
                    <h3 className="mt-7 font-sans text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-fg">
                      That didn&rsquo;t send.
                    </h3>
                    <p className="mt-3 max-w-sm text-[13.5px] leading-[1.7] text-fg-muted">
                      Something went wrong on the way. Try again, or email me
                      directly at{" "}
                      <a href={`mailto:${SITE.email}`} className="text-link">
                        {SITE.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-8 self-start border-b border-border-dark pb-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      Try again
                    </button>
                  </motion.div>
                ) : status === "rateLimited" ? (
                  <motion.div
                    key="rateLimited"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex min-h-[400px] flex-col justify-center py-8"
                    aria-live="polite"
                  >
                    <span className="flex h-12 w-12 items-center justify-center border border-border-dark text-fg-muted">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <h3 className="mt-7 font-sans text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-fg">
                      Give it a minute.
                    </h3>
                    <p className="mt-3 max-w-sm text-[13.5px] leading-[1.7] text-fg-muted">
                      {retryAfter > 0
                        ? `You can send another message in ${retryAfter} second${
                            retryAfter === 1 ? "" : "s"
                          }.`
                        : "You can try again now."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      disabled={retryAfter > 0}
                      className="mt-8 self-start border-b border-border-dark pb-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {retryAfter > 0
                        ? `Try again in ${retryAfter}s`
                        : "Try again"}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-6"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mono-label text-fg-faint"
                      >
                        Name
                      </label>
                      <input
                        required
                        type="text"
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-bg/40 px-3 py-2.5 text-[14px] text-fg outline-none transition-colors placeholder:text-fg-faint focus:border-accent focus:ring-1 focus:ring-accent/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mono-label text-fg-faint"
                      >
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-bg/40 px-3 py-2.5 text-[14px] text-fg outline-none transition-colors placeholder:text-fg-faint focus:border-accent focus:ring-1 focus:ring-accent/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mono-label text-fg-faint"
                      >
                        Message
                      </label>
                      <textarea
                        required
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="A role, a project, or a problem worth talking through."
                        className="mt-1.5 w-full resize-none rounded-[2px] border border-border bg-bg/40 px-3 py-2.5 text-[14px] leading-[1.65] text-fg outline-none transition-colors placeholder:text-fg-faint focus:border-accent focus:ring-1 focus:ring-accent/30"
                      />
                    </div>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        type="text"
                        id="website"
                        name="_honeypot"
                        value={formData._honeypot}
                        onChange={handleChange}
                        autoComplete="off"
                        tabIndex={-1}
                      />
                    </div>

                    {TURNSTILE_SITEKEY && (
                      <div className="flex justify-center pt-1">
                        <div ref={turnstileRef} />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group flex w-full items-center justify-between gap-4 bg-ink px-5 py-4 text-[13px] font-medium text-bg transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
                    >
                      <span>
                        {status === "submitting" ? "Sending…" : "Send message"}
                      </span>
                      {status === "submitting" ? (
                        <span
                          className="h-4 w-4 animate-spin rounded-full border border-bg/30 border-t-bg"
                          aria-hidden="true"
                        />
                      ) : (
                        <svg
                          width="15"
                          height="15"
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
                      )}
                    </button>

                    <p className="text-[10.5px] leading-relaxed text-fg-faint">
                      No database, no newsletter. This goes straight to my
                      inbox.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
