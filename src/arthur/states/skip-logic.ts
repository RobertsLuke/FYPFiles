/**
 * SKIP_LOGIC state handler.
 *
 * Non-interactive. Evaluates the student's grounding response, builds
 * skip/teach lists, sets grounding score.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { State } from "../core/models";
import { callLlmEvaluation } from "../core/llm-client";
import {
  buildSkipLogicPrompt,
  buildSkipLogicUserMessage,
} from "../prompts/skip-logic";
import { DEFAULT_GROUNDING_THRESHOLD } from "../core/config";

export class SkipLogicState implements BaseState {
  readonly stateId = State.SKIP_LOGIC;
  readonly isInteractive = false;

  async execute(context: StateContext): Promise<StateResult> {
    const lesson = context.lesson;

    const systemPrompt = buildSkipLogicPrompt(lesson);
    const userMessage = buildSkipLogicUserMessage(context.groundingResponse);

    const evaluation = await callLlmEvaluation(systemPrompt, userMessage);

    const granuleAssessments =
      (evaluation.granule_assessments as Record<string, Record<string, unknown>>) ?? {};
    const totalDemonstrated =
      (evaluation.total_points_demonstrated as number) ?? 0;

    const granulesToSkip: string[] = [];
    const granulesToTeach: string[] = [];

    for (const node of lesson.nodes) {
      for (const granule of node.granules) {
        const assessment = granuleAssessments[granule.id] ?? {};
        const conceptsDemonstrated =
          (assessment.marks_demonstrated as string[]) ?? [];

        if (conceptsDemonstrated.length >= granule.points) {
          granulesToSkip.push(granule.id);

          // Record demonstrated concepts as proven (grounding-sourced)
          const sr = context.sessionRecord;
          for (const conceptId of conceptsDemonstrated) {
            if (!sr.conceptsProven.includes(conceptId)) {
              sr.conceptsProven.push(conceptId);
              sr.conceptTimeline.push({
                conceptId,
                granuleId: granule.id,
                earnedAt: new Date().toISOString(),
                attemptNumber: 0, // 0 = demonstrated in grounding
              });
            }
          }
        } else {
          granulesToTeach.push(granule.id);
        }
      }
    }

    context.groundingScore = totalDemonstrated;
    context.granulesToSkip = granulesToSkip;
    context.granulesToTeach = granulesToTeach;

    const thresholdPoints = lesson.totalPoints * DEFAULT_GROUNDING_THRESHOLD;
    if (totalDemonstrated >= thresholdPoints) {
      return ["", State.METRICS];
    }

    this.setStartingPosition(context);
    return ["", State.TEACHING];
  }

  private setStartingPosition(context: StateContext): void {
    for (let ni = 0; ni < context.lesson.nodes.length; ni++) {
      const node = context.lesson.nodes[ni];
      for (let gi = 0; gi < node.granules.length; gi++) {
        if (context.granulesToTeach.includes(node.granules[gi].id)) {
          context.currentNodeIndex = ni;
          context.currentGranuleIndex = gi;
          return;
        }
      }
    }
    context.currentNodeIndex = 0;
    context.currentGranuleIndex = 0;
  }
}
