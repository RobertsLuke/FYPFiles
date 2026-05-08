/**
 * METRICS state handler — end-of-lesson summary.
 *
 * Interactive (one-shot). Generates a personalised summary via LLM
 * and stays at METRICS, which signals session completion.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { State, MisconceptionStatus } from "../core/models";
import { callLlm } from "../core/llm-client";
import { buildMetricsPrompt } from "../prompts/metrics";
import type { MetricsSummaryData } from "../prompts/metrics";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import {
  getProvenConceptCount,
  getTotalConceptCount,
  getNodeProgress,
} from "../core/mark-tracker";

export class MetricsState implements BaseState {
  readonly stateId = State.METRICS;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    // Safety guard — input is disabled once isComplete is true
    if (studentInput !== undefined) {
      return ["", State.METRICS];
    }

    const data = this.buildSummaryData(context);
    const statePrompt = buildMetricsPrompt(data);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.MILESTONE, context);

    const summary = await callLlm(systemPrompt, "Deliver the end-of-lesson summary.");
    return [summary, State.METRICS];
  }

  private buildSummaryData(context: StateContext): MetricsSummaryData {
    const earned = getProvenConceptCount(context);
    const total = getTotalConceptCount(context.lesson);
    const progressPercent = total > 0 ? Math.round((earned / total) * 100) : 100;

    const nodeBreakdown = context.lesson.nodes.map((node, idx) => ({
      title: node.title,
      progressPercent: Math.round(getNodeProgress(context, idx) * 100),
    }));

    // Granule stats
    let skippedFromGrounding = 0;
    let passedFirstAttempt = 0;
    let passedMultipleAttempts = 0;
    let deferred = 0;

    for (const node of context.lesson.nodes) {
      for (const granule of node.granules) {
        if (context.granulesToSkip.includes(granule.id)) {
          skippedFromGrounding++;
          continue;
        }

        const result = context.granuleResults[granule.id];
        if (!result) continue;

        if (result.deferred) {
          deferred++;
        } else if (result.passed && result.attempts.length === 1) {
          passedFirstAttempt++;
        } else if (result.passed) {
          passedMultipleAttempts++;
        }
      }
    }

    // Misconceptions
    const totalMisconceptions = context.misconceptions.length;
    const resolved = context.misconceptions.filter(
      (m) => m.status === MisconceptionStatus.RESOLVED,
    ).length;
    const active = context.misconceptions.filter(
      (m) => m.status === MisconceptionStatus.ACTIVE,
    ).length;

    // Dominant language signal
    const counts = context.sessionRecord.languageSignalCounts;
    const dominantSignal = Object.entries(counts).sort(
      ([, a], [, b]) => b - a,
    )[0]?.[0] ?? "neutral";

    const sessionDurationMs =
      Date.now() - new Date(context.sessionRecord.startedAt).getTime();

    return {
      lessonTitle: context.lesson.title,
      conceptsProven: earned,
      conceptsTotal: total,
      progressPercent,
      nodeBreakdown,
      granuleStats: {
        skippedFromGrounding,
        passedFirstAttempt,
        passedMultipleAttempts,
        deferred,
      },
      weaknesses: context.weaknessLogs.map((w) => ({
        granuleId: w.granuleId,
        missed: w.missed,
        nature: w.nature,
      })),
      misconceptionsSummary: {
        total: totalMisconceptions,
        resolved,
        active,
      },
      averageResponseTimeMs: context.sessionRecord.averageResponseTimeMs,
      sessionDurationMs,
      dominantSignal,
    };
  }
}
