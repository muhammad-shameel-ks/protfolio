/**
 * Pipeline simulation state.
 *
 * One timer owns the whole run: it reveals the active stage's log lines,
 * then marks that stage passed before moving to the next. The terminal and
 * the stage list both read from this state, so they cannot drift apart.
 */

import { useCallback, useEffect, useState } from "react";
import { PIPELINE_STEPS } from "../data/pipeline";

export type PipelineMode = "ready" | "running" | "complete" | "inspect";

export interface PipelineState {
  mode: PipelineMode;
  activeStepIndex: number;
  isSimulating: boolean;
  isComplete: boolean;
  completedSteps: number[];
  revealedLines: number;
  currentStep: (typeof PIPELINE_STEPS)[number];
  startSimulation: () => void;
  selectStep: (index: number) => void;
  reset: () => void;
}

const LAST_INDEX = PIPELINE_STEPS.length - 1;
const LINE_DELAY = 420;
const STAGE_DELAY = 650;

export function usePipelineSimulation(): PipelineState {
  const [mode, setMode] = useState<PipelineMode>("ready");
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [revealedLines, setRevealedLines] = useState(
    PIPELINE_STEPS[0].logs.length,
  );

  const isSimulating = mode === "running";

  useEffect(() => {
    if (!isSimulating) return;

    const step = PIPELINE_STEPS[activeStepIndex];
    const allLinesRevealed = revealedLines >= step.logs.length;
    const delay = allLinesRevealed ? STAGE_DELAY : LINE_DELAY;

    const timer = window.setTimeout(() => {
      if (!allLinesRevealed) {
        setRevealedLines((count) => Math.min(count + 1, step.logs.length));
        return;
      }

      setCompletedSteps((previous) =>
        previous.includes(activeStepIndex)
          ? previous
          : [...previous, activeStepIndex],
      );

      if (activeStepIndex < LAST_INDEX) {
        setActiveStepIndex(activeStepIndex + 1);
        // Start the next stage with its first line already visible so the
        // terminal never sits blank between stages.
        setRevealedLines(1);
      } else {
        setMode("complete");
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isSimulating, activeStepIndex, revealedLines]);

  const startSimulation = useCallback(() => {
    setMode("running");
    setActiveStepIndex(0);
    setCompletedSteps([]);
    setRevealedLines(1);
  }, []);

  const selectStep = useCallback((index: number) => {
    setMode("inspect");
    setActiveStepIndex(index);
    setRevealedLines(PIPELINE_STEPS[index].logs.length);
  }, []);

  const reset = useCallback(() => {
    setMode("ready");
    setActiveStepIndex(0);
    setCompletedSteps([]);
    setRevealedLines(PIPELINE_STEPS[0].logs.length);
  }, []);

  return {
    mode,
    activeStepIndex,
    isSimulating,
    isComplete: mode === "complete",
    completedSteps,
    revealedLines,
    currentStep: PIPELINE_STEPS[activeStepIndex],
    startSimulation,
    selectStep,
    reset,
  };
}
