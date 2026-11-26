import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PIPELINE_STEPS, PIPELINE_TOTAL_DURATION } from "../../data/pipeline";
import { usePipelineSimulation } from "../../hooks/usePipelineSimulation";
import SectionHeading from "./SectionHeading";

const TOTAL = PIPELINE_STEPS.length;

function PlayIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 12 4.5 4.5L19 6.5" />
    </svg>
  );
}

export default function InfraFlow() {
  const [pipelineOpen, setPipelineOpen] = useState(false);
  const {
    mode,
    activeStepIndex,
    isSimulating,
    isComplete,
    completedSteps,
    revealedLines,
    currentStep,
    startSimulation,
    selectStep,
    reset,
  } = usePipelineSimulation();

  const stepFraction = currentStep.logs.length
    ? revealedLines / currentStep.logs.length
    : 1;

  const progress = isComplete
    ? 100
    : Math.min(
        100,
        Math.round(
          ((completedSteps.length + (isSimulating ? stepFraction : 0)) /
            TOTAL) *
            100,
        ),
      );

  const statusText =
    mode === "running"
      ? `Running step ${activeStepIndex + 1} of ${TOTAL}`
      : mode === "complete"
        ? "Pipeline passed"
        : mode === "inspect"
          ? `Viewing step ${activeStepIndex + 1}`
          : "Ready to run";

  return (
    <section id="infra" className="border-t border-border bg-surface-warm">
      <div className="container-page section-pad">
        <SectionHeading
          number="05"
          eyebrow="Infrastructure"
          title={
            <>
              From commit to cluster,{" "}
              <span className="font-display font-normal italic text-accent">
                without a cloud bill.
              </span>
            </>
          }
          description="Every side project ships through the same four stages: a push to GitHub, a container build, a WireGuard tunnel, and a K3s rollout on a refurbished Sony VAIO. It is not a cloud diagram — it is the runbook I actually use."
        />

        <p className="mt-8 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-l border-accent/60 pl-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-fg-muted md:mt-12 md:text-[12px]">
          <span className="text-fg">
            Push → build → tunnel → K3s rollout
          </span>
          <span className="text-border-dark" aria-hidden="true">
            ·
          </span>
          <span>{PIPELINE_TOTAL_DURATION} total</span>
          <span className="text-border-dark" aria-hidden="true">
            ·
          </span>
          <span>refurbished Sony VAIO</span>
        </p>

        {/* Mobile: the terminal is opt-in to keep the page short. Always shown from md up. */}
        <button
          type="button"
          aria-expanded={pipelineOpen}
          aria-controls="pipeline-terminal"
          onClick={() => setPipelineOpen((open) => !open)}
          className="mono-label mt-5 inline-flex min-h-11 items-center gap-2 border-b border-border-dark text-fg transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          {pipelineOpen ? "Hide the pipeline" : "View the pipeline"}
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
              className={`transition-transform duration-200 ${pipelineOpen ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
        </button>

        <div
          id="pipeline-terminal"
          className={`mt-5 overflow-hidden border border-border bg-paper md:block ${
            pipelineOpen ? "block" : "hidden"
          }`}
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-border px-4 py-3 md:px-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-muted">
                homelab / pipeline
              </span>
              <span className="border border-border px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-faint">
                main
              </span>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-4">
              <span
                className={`flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] ${
                  mode === "running" || mode === "complete"
                    ? "text-accent"
                    : "text-fg-muted"
                }`}
                aria-live="polite"
              >
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    mode === "running" || mode === "complete"
                      ? "bg-accent"
                      : "bg-border-dark"
                  }`}
                  aria-hidden="true"
                />
                {statusText}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={startSimulation}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 rounded-[2px] bg-ink px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-bg transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
                >
                  <PlayIcon />
                  {isSimulating
                    ? "Running"
                    : mode === "ready"
                      ? "Run pipeline"
                      : "Run again"}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted transition-colors hover:border-border-dark hover:text-fg"
                >
                  <ResetIcon />
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[340px_1fr]">
            {/* Stage list */}
            <ol className="border-b border-border lg:border-b-0 lg:border-r">
              {PIPELINE_STEPS.map((step, index) => {
                const isPassed = completedSteps.includes(index);
                const isActive = activeStepIndex === index;
                const isRunning = isActive && isSimulating;
                const state =
                  isActive && mode === "inspect"
                    ? "viewing"
                    : isPassed
                      ? "passed"
                      : isRunning
                        ? "running"
                        : isActive
                          ? "next"
                          : "queued";

                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => selectStep(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group w-full border-b border-border px-4 py-4 text-left transition-colors last:border-b-0 md:px-5 ${
                        isActive
                          ? "bg-accent-wash/45"
                          : "hover:bg-paper-deep/60"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 font-mono text-[10.5px] tracking-[0.12em] ${
                            isActive ? "text-accent" : "text-fg-faint"
                          }`}
                        >
                          {step.number}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`text-[13.5px] font-medium ${
                                isActive ? "text-fg" : "text-ink-soft"
                              }`}
                            >
                              {step.title}
                            </span>
                            <StageStatus state={state} />
                          </div>
                          <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-faint">
                            {step.subtitle}
                          </p>

                          {isRunning && (
                            <div
                              className="mt-3 h-px w-full bg-border"
                              aria-hidden="true"
                            >
                              <div
                                className="h-px bg-accent transition-[width] duration-300 ease-linear"
                                style={{ width: `${stepFraction * 100}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Terminal */}
            <Terminal
              mode={mode}
              step={currentStep}
              stepIndex={activeStepIndex}
              revealedLines={revealedLines}
              isComplete={isComplete}
              isSimulating={isSimulating}
              progress={progress}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-4 py-3 md:px-5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-faint">
              node-vaio · Arch Linux · K3s
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-faint">
              {isComplete
                ? `All ${TOTAL} stages passed`
                : `${completedSteps.length} of ${TOTAL} stages passed`}
            </span>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-y-6 border-t border-border pt-6 md:mt-10 md:grid-cols-4">
          {[
            { label: "Hardware", value: "Sony VAIO" },
            { label: "Operating system", value: "Arch Linux" },
            { label: "Orchestration", value: "K3s, single node" },
            { label: "Exposure", value: "No public ports" },
          ].map((item) => (
            <div
              key={item.label}
              className="md:border-l md:border-border md:px-6 md:first:border-l-0 md:first:pl-0"
            >
              <dt className="mono-label text-fg-faint">{item.label}</dt>
              <dd className="mt-1.5 text-[13px] font-medium text-fg">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function StageStatus({
  state,
}: {
  state: "passed" | "running" | "viewing" | "next" | "queued";
}) {
  if (state === "passed") {
    return (
      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent">
        <CheckIcon />
        passed
      </span>
    );
  }
  if (state === "running") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent">
        <span className="inline-block h-1 w-1 rounded-full bg-accent" />
        running
      </span>
    );
  }
  if (state === "viewing") {
    return (
      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">
        viewing
      </span>
    );
  }
  if (state === "next") {
    return (
      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">
        next
      </span>
    );
  }
  return (
    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
      queued
    </span>
  );
}

function Terminal({
  mode,
  step,
  stepIndex,
  revealedLines,
  isComplete,
  isSimulating,
  progress,
}: {
  mode: "ready" | "running" | "complete" | "inspect";
  step: (typeof PIPELINE_STEPS)[number];
  stepIndex: number;
  revealedLines: number;
  isComplete: boolean;
  isSimulating: boolean;
  progress: number;
}) {
  const reduce = useReducedMotion();
  const visibleLogs = step.logs.slice(0, revealedLines);

  return (
    <div className="relative flex min-w-0 flex-col bg-terminal text-[#e9e2d5]">
      {/* Terminal progress */}
      <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-accent transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <span className="truncate font-mono text-[10.5px] tracking-[0.04em] text-[#a79e8d]">
            <span className="hidden sm:inline">runner@node-vaio: </span>
            ~/homelab
          </span>
        </div>
        <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8778]">
          step {step.number} / 0{TOTAL}
        </span>
      </div>

      <div className="flex items-baseline gap-2 border-b border-white/10 px-4 py-3 font-mono text-[11px] leading-relaxed md:text-[12px]">
        <span className="text-accent-bright">$</span>
        <span className="break-all text-[#f1eadf]">{step.command}</span>
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-label={`Output for ${step.title}`}
        className="min-h-[206px] flex-1 px-4 py-4 font-mono text-[11px] leading-[1.95] md:text-[12px]"
      >
        {visibleLogs.map((log, index) => (
          <motion.div
            key={`${step.id}-${index}`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="flex items-start gap-2.5"
          >
            <span className="w-3 shrink-0 text-[#8e8778]" aria-hidden="true">
              {log.status === "success"
                ? "✓"
                : log.status === "highlight"
                  ? "→"
                  : "·"}
            </span>
            <span
              className={
                log.status === "success"
                  ? "text-[#e39772]"
                  : log.status === "highlight"
                    ? "font-medium text-[#f4ecdf]"
                    : "text-[#b9b0a1]"
              }
            >
              {log.text}
            </span>
          </motion.div>
        ))}

        {isSimulating && (
          <div className="flex items-start gap-2.5" aria-hidden="true">
            <span className="w-3 shrink-0 text-[#8e8778]">·</span>
            <span className="animate-blink text-accent-bright">▍</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-t border-white/10 px-4 py-3">
        <p className="max-w-md text-[10.5px] leading-relaxed text-[#a79e8d]">
          {step.description}
        </p>
        <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8778]">
          {isSimulating
            ? `${revealedLines}/${step.logs.length} lines`
            : step.duration}
        </span>
      </div>

      {isComplete && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.035] px-4 py-3"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#e39772]">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e39772]/50">
              <CheckIcon />
            </span>
            Pipeline passed
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8778]">
            {PIPELINE_TOTAL_DURATION} · deployment live
          </span>
        </motion.div>
      )}

      <span className="sr-only">
        {mode === "complete"
          ? `All ${TOTAL} stages completed.`
          : mode === "running"
            ? `Stage ${stepIndex + 1} of ${TOTAL} in progress.`
            : `Viewing stage ${stepIndex + 1} of ${TOTAL}.`}
      </span>
    </div>
  );
}
