/**
 * Replays one deploy run: each job streams its log lines, then the next
 * job starts. The viewer can click any job to inspect its logs.
 */

import { useState, useEffect, useCallback } from "react";
import { PIPELINE_STEPS } from "../data/pipeline";

export type RunState = "queued" | "running" | "success";

export interface PipelineState {
  runState: RunState;
  /** Index of the job currently executing (-1 before start, length when done). */
  runningIndex: number;
  /** Lines revealed for the running job. */
  revealedLines: number;
  /** Job whose logs are on screen. */
  viewIndex: number;
  start: () => void;
  finish: () => void;
  view: (index: number) => void;
}

export function usePipelineSimulation(): PipelineState {
  const [runningIndex, setRunningIndex] = useState(-1);
  const [revealedLines, setRevealedLines] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const [pinned, setPinned] = useState(false);

  const done = runningIndex >= PIPELINE_STEPS.length;
  const runState: RunState = runningIndex < 0 ? "queued" : done ? "success" : "running";

  useEffect(() => {
    if (runningIndex < 0 || done) return;
    const step = PIPELINE_STEPS[runningIndex];
    const perLine = step.replayMs / (step.logs.length + 1);
    const t = setTimeout(() => {
      if (revealedLines < step.logs.length) {
        setRevealedLines((n) => n + 1);
      } else {
        setRunningIndex((i) => i + 1);
        setRevealedLines(0);
      }
    }, perLine);
    return () => clearTimeout(t);
  }, [runningIndex, revealedLines, done]);

  // Follow the running job unless the viewer picked one.
  useEffect(() => {
    if (!pinned && runningIndex >= 0 && !done) setViewIndex(runningIndex);
  }, [runningIndex, pinned, done]);

  const start = useCallback(() => {
    setPinned(false);
    setViewIndex(0);
    setRevealedLines(0);
    setRunningIndex(0);
  }, []);

  const finish = useCallback(() => {
    setRunningIndex(PIPELINE_STEPS.length);
    setViewIndex(PIPELINE_STEPS.length - 1);
  }, []);

  const view = useCallback((index: number) => {
    setPinned(true);
    setViewIndex(index);
  }, []);

  return { runState, runningIndex, revealedLines, viewIndex, start, finish, view };
}
