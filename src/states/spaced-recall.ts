/**
 * SPACED_RECALL state handler.
 *
 * Interactive. 1-3 quick recall questions on concepts the student
 * has already proven. Reinforcement only — failures do NOT log as
 * weaknesses or change proficiency status.
 *
 * Flow:
 *   1. No input: pick a verification component or text question.
 *   2. With input: brief feedback, advance queue.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { addConversationEntry, advanceToNextNode } from "../core/context";
import { State } from "../core/models";
import type { Concept } from "../core/models";
import { callLlm } from "../core/llm-client";
import { buildSpacedRecallPrompt } from "../prompts/spaced-recall";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import {
  pickVerificationComponent,
  toComponentDecl,
} from "../core/verification-component-picker";

export class SpacedRecallState implements BaseState {
  readonly stateId = State.SPACED_RECALL;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.askQuestion(context);
    }
    return this.handleAnswer(context);
  }

  private findConcept(context: StateContext, conceptId: string): Concept | null {
    for (const node of context.lesson.nodes) {
      for (const granule of node.granules) {
        const c = granule.concepts.find((c) => c.id === conceptId);
        if (c) return c;
      }
    }
    return null;
  }

  private async askQuestion(context: StateContext): Promise<StateResult> {
    const conceptId =
      context.spacedRecallQueue[context.spacedRecallIndex];
    const concept = this.findConcept(context, conceptId);

    if (!concept) {
      return this.advance(context);
    }

    // Opening message for first recall question
    if (context.spacedRecallIndex === 0) {
      const intro = "Before we move on, let's keep a few things fresh.";
      addConversationEntry(context, "tutor", intro);
    }

    // Try component-based question
    try {
      const recentTypes = context.componentHistory.slice(-3);
      const result = await pickVerificationComponent(
            [concept], recentTypes, context.lesson.title, undefined, context.lesson.lessonType,
          );
      if (result) {
        context.pendingComponents.push(toComponentDecl(result));
        context.componentHistory.push(result.type);

        addConversationEntry(context, "tutor", `[Recall: ${result.type}]`);
        context.questionPosedAt = Date.now();

        const intro = context.spacedRecallIndex === 0
          ? "Before we move on, let's keep a few things fresh."
          : "";
        return [intro, State.SPACED_RECALL];
      }
    } catch {
      // Fall through to text
    }

    // Fallback text question
    const statePrompt = buildSpacedRecallPrompt(concept);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT, context);
    const response = await callLlm(systemPrompt, "Ask the recall question.");

    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();
    return [response, State.SPACED_RECALL];
  }

  private handleAnswer(context: StateContext): StateResult {
    // Spaced recall is reinforcement only — no proficiency changes, no weakness logging
    context.spacedRecallIndex += 1;

    if (context.spacedRecallIndex < context.spacedRecallQueue.length) {
      return ["", State.SPACED_RECALL];
    }

    return this.advance(context);
  }

  private advance(context: StateContext): StateResult {
    if (advanceToNextNode(context)) {
      return ["", State.TEACHING];
    }
    return ["", State.METRICS];
  }
}
