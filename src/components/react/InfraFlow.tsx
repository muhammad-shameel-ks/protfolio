import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { PIPELINE_STEPS, TOTAL_SECONDS } from "../../data/pipeline";
import { usePipelineSimulation } from "../../hooks/usePipelineSimulation";

const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);

// Cumulative offsets so each job's bar sits where it ran in the timeline.
const OFFSETS = PIPELINE_STEPS.reduce<number[]>((acc, _s, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + PIPELINE_STEPS[i - 1].seconds);
  return acc;
}, []);

const SPECS = [
  { k: "Machine", v: "Refurbished Sony VAIO" },
  { k: "OS", v: "Arch Linux" },
  { k: "Orchestration", v: "K3s" },
  { k: "Network", v: "Tailscale (WireGuard)" },
  { k: "Also running", v: "Pi-hole, PocketBase" },
];

export default function InfraFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion();
  const { runState, runningIndex, revealedLines, viewIndex, start, finish, view } =
    usePipelineSimulation();

  useEffect(() => {
    if (!inView || runState !== "queued") return;
    if (reduce) finish();
    else start();
  }, [inView, reduce, runState, start, finish]);

  const step = PIPELINE_STEPS[viewIndex];
  const visibleLines =
    viewIndex < runningIndex || runState === "success"
      ? step.logs.length
      : viewIndex === runningIndex
        ? revealedLines
        : 0;

  return (
    <section
      id="infra"
      className="px-6 md:px-12 lg:px-20 py-20 md:py-28 border-y border-border/70 bg-surface/40"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end mb-10 md:mb-12">
          <div className="md:col-span-7">
            <span className="font-[Silkscreen] text-[12px] tracking-widest uppercase text-accent">
              The engineering behind it
            </span>
            <h2 className="text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-fg mt-3">
              My side projects deploy to a laptop in my room.
            </h2>
          </div>
          <p className="md:col-span-5 text-fg-muted text-base font-light leading-relaxed">
            A push to <code className="font-mono text-[0.9em] text-fg">main</code> builds in GitHub
            Actions, reaches a K3s node over Tailscale and rolls out with no public ports open. Here's
            one run, start to finish.
          </p>
        </div>

        <div ref={ref} className="rounded-2xl border border-border-dark/70 bg-white overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.03)]">
          {/* Run header */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-border">
            <div className="flex items-center gap-2 min-w-0 font-mono text-[11px] text-fg-muted">
              <span className="text-fg font-medium">deploy.yml</span>
              <span className="text-fg-faint">/</span>
              <span>main</span>
              <span className="text-fg-faint hidden sm:inline">/</span>
              <span className="hidden sm:inline">8e3f91a</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <RunBadge state={runState} />
              <button
                type="button"
                onClick={start}
                disabled={runState === "running"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border text-[11px] font-medium text-fg-muted hover:text-fg hover:border-border-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Re-run
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Jobs */}
            <ol className="p-2 sm:p-3 md:border-r border-border">
              {PIPELINE_STEPS.map((s, i) => {
                const status =
                  runState === "success" || i < runningIndex
                    ? "done"
                    : i === runningIndex
                      ? "running"
                      : "pending";
                const selected = i === viewIndex;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => view(i)}
                      aria-pressed={selected}
                      className={`w-full text-left rounded-lg px-3 py-3 transition-colors ${
                        selected ? "bg-surface" : "hover:bg-surface/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <StatusIcon status={status} />
                        <div className="flex-1 min-w-0">
                          <div className={`text-sm font-medium ${status === "pending" ? "text-fg-muted" : "text-fg"}`}>
                            {s.title}
                          </div>
                          <div className="text-[11px] text-fg-faint font-mono truncate">{s.subtitle}</div>
                        </div>
                        <span className="font-mono text-[11px] text-fg-muted tabular-nums">
                          {status === "done" ? fmt(s.seconds) : status === "running" ? "…" : ""}
                        </span>
                      </div>
                      {/* Gantt bar */}
                      <div className="mt-2.5 ml-8 h-1 rounded-full bg-border/60 relative overflow-hidden">
                        <motion.span
                          className={`absolute inset-y-0 rounded-full ${status === "pending" ? "bg-transparent" : "bg-fg/80"}`}
                          style={{
                            left: `${(OFFSETS[i] / TOTAL_SECONDS) * 100}%`,
                          }}
                          initial={false}
                          animate={{
                            width:
                              status === "pending"
                                ? "0%"
                                : `${Math.max((s.seconds / TOTAL_SECONDS) * 100, 2.5)}%`,
                          }}
                          transition={{ duration: status === "running" ? s.replayMs / 1000 : 0.3, ease: "linear" }}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
              <li className="px-3 pt-3 pb-1 flex items-center justify-between font-mono text-[11px] text-fg-faint">
                <span>Total</span>
                <span className="tabular-nums">{runState === "success" ? fmt(TOTAL_SECONDS) : "—"}</span>
              </li>
            </ol>

            {/* Logs */}
            <div className="bg-[#151413] text-zinc-300 font-mono text-[11.5px] leading-relaxed p-4 sm:p-5 min-h-[260px] flex flex-col">
              <div className="flex items-center justify-between text-[10.5px] text-zinc-500 mb-3">
                <span>
                  job <span className="text-zinc-300">{step.id}</span>
                </span>
                <span className="tabular-nums">
                  {String(viewIndex + 1).padStart(2, "0")} / {String(PIPELINE_STEPS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="text-zinc-100 break-all">
                <span className="text-accent select-none">$ </span>
                {step.command}
              </div>
              <div className="mt-3 space-y-1">
                {step.logs.slice(0, visibleLines).map((l, idx) => (
                  <motion.div
                    key={`${step.id}-${idx}`}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex gap-2"
                  >
                    <span className="text-zinc-600 select-none tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                    <span
                      className={
                        l.status === "success"
                          ? "text-emerald-300"
                          : l.status === "highlight"
                            ? "text-amber-200"
                            : "text-zinc-400"
                      }
                    >
                      {l.text}
                    </span>
                  </motion.div>
                ))}
                {runState === "running" && viewIndex === runningIndex && (
                  <span className="inline-block w-1.5 h-3.5 bg-zinc-400 animate-pulse align-middle" aria-hidden="true" />
                )}
                {visibleLines === 0 && runState === "queued" && (
                  <span className="text-zinc-600">Waiting for runner…</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Spec sheet */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.6fr)] gap-x-6 gap-y-5">
          {SPECS.map(({ k, v }) => (
            <div key={k}>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-faint">{k}</div>
              <div className="text-sm text-fg mt-1">{v}</div>
            </div>
          ))}
          <p className="col-span-2 sm:col-span-3 lg:col-span-1 text-xs text-fg-muted leading-relaxed lg:border-l lg:border-border lg:pl-6">
            It has gone down at 2 AM more than once. Every outage taught me something about
            networking, storage or Kubernetes that no tutorial covered.
          </p>
        </div>
      </div>
    </section>
  );
}

function RunBadge({ state }: { state: "queued" | "running" | "success" }) {
  const map = {
    queued: { dot: "bg-fg-faint", text: "text-fg-muted", label: "Queued" },
    running: { dot: "bg-amber-500 animate-pulse", text: "text-amber-700", label: "In progress" },
    success: { dot: "bg-emerald-500", text: "text-emerald-700", label: "Success" },
  }[state];
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${map.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${map.dot}`} />
      {map.label}
    </span>
  );
}

function StatusIcon({ status }: { status: "done" | "running" | "pending" }) {
  if (status === "done")
    return (
      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
        <Check className="w-3 h-3" strokeWidth={3} />
      </span>
    );
  if (status === "running")
    return (
      <span className="w-5 h-5 rounded-full border-2 border-amber-500 border-t-transparent animate-spin shrink-0" />
    );
  return <span className="w-5 h-5 rounded-full border border-dashed border-fg-faint shrink-0" />;
}
