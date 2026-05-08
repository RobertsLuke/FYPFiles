/**
 * Session progress — computed snapshot of session state for UI consumption.
 *
 * This is a read model: derived fresh from StateContext after each transition.
 * Nothing here is stored; it's always recomputed from the raw data.
 */

import type { StateContext } from "./context";
import type { LanguageSignal } from "./models";
import { getProvenConceptCount, getOverallProgress, getNodeProgress } from "./mark-tracker";
import { getEffectiveChunkTarget } from "./chunk-adapter";

export interface SessionProgress {
  conceptsProven: number;
  conceptsTotal: number;
  progressFraction: number;

  nodeProgress: Array<{
    nodeId: string;
    nodeTitle: string;
    progress: number;
  }>;

  sessionDurationMs: number;
  averageResponseTimeMs: number;

  languageSignalCounts: Record<LanguageSignal, number>;

  currentNodeIndex: number;
  currentGranuleIndex: number;
  currentState: string;

  currentChunkTarget: number;
}

export function computeSessionProgress(ctx: StateContext): SessionProgress {
  const now = Date.now();
  const startTime = new Date(ctx.sessionRecord.startedAt).getTime();

  return {
    conceptsProven: getProvenConceptCount(ctx),
    conceptsTotal: ctx.lesson.totalPoints,
    progressFraction: getOverallProgress(ctx),
    nodeProgress: ctx.lesson.nodes.map((node, i) => ({
      nodeId: node.id,
      nodeTitle: node.title,
      progress: getNodeProgress(ctx, i),
    })),
    sessionDurationMs: now - startTime,
    averageResponseTimeMs: ctx.sessionRecord.averageResponseTimeMs,
    languageSignalCounts: { ...ctx.sessionRecord.languageSignalCounts },
    currentNodeIndex: ctx.currentNodeIndex,
    currentGranuleIndex: ctx.currentGranuleIndex,
    currentState: ctx.currentState,
    currentChunkTarget: getEffectiveChunkTarget(ctx),
  };
}
