/**
 * PROFICIENCY_VERIFY state handler.
 *
 * Interactive. Asks 1-3 targeted questions on concepts the student
 * hasn't demonstrated proficiency in. Uses LLM component picker
 * for varied verification formats.
 *
 * Flow:
 *   1. No input: pick a verification component or text question for next concept.
 *   2. With input: evaluate, record proficiency, advance queue.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import {
  addConversationEntry,
  advanceToNextNode,
} from "../core/context";
import { State } from "../core/models";
import type { Concept } from "../core/models";
import { callLlm, callLlmEvaluation } from "../core/llm-client";
import { buildProficiencyVerifyPrompt } from "../prompts/proficiency-verify";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import {
  pickVerificationComponent,
  toComponentDecl,
} from "../core/verification-component-picker";
import {
  SPACED_RECALL_TRIGGER_CHANCE,
  SPACED_RECALL_MAX_QUESTIONS,
} from "../core/config";
import { getProvenConceptIds } from "../core/context";

export class ProficiencyVerifyState implements BaseState {
  readonly stateId = State.PROFICIENCY_VERIFY;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.askQuestion(context);
    }
    return this.evaluateAnswer(context, studentInput);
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
      context.proficiencyVerifyQueue[context.proficiencyVerifyIndex];
    const concept = this.findConcept(context, conceptId);

    if (!concept) {
      return this.advance(context);
    }

    // Try component-based verification
    try {
      const recentTypes = context.componentHistory.slice(-3);
      const result = await pickVerificationComponent(
            [concept], recentTypes, context.lesson.title, undefined, context.lesson.lessonType,
          );
      if (result) {
        context.pendingComponents.push(toComponentDecl(result));
        context.componentHistory.push(result.type);
        context.checkpoint.activeVerificationComponent = result;

        addConversationEntry(context, "tutor", `[Proficiency check: ${result.type}]`);
        context.questionPosedAt = Date.now();
        return ["", State.PROFICIENCY_VERIFY];
      }
    } catch {
      // Fall through to text
    }

    // Fallback text question
    const statePrompt = buildProficiencyVerifyPrompt(concept);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT, context);
    const response = await callLlm(systemPrompt, "Ask the catch-up question.");

    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();
    return [response, State.PROFICIENCY_VERIFY];
  }

  private async evaluateAnswer(
    context: StateContext,
    studentInput: string,
  ): Promise<StateResult> {
    const conceptId =
      context.proficiencyVerifyQueue[context.proficiencyVerifyIndex];
    const concept = this.findConcept(context, conceptId);

    if (concept) {
      const evalPrompt = `Evaluate if the student demonstrated understanding of: ${concept.id}: ${concept.detail}
Return JSON: { "demonstrated": true/false, "notes": "brief" }`;

      const result = await callLlmEvaluation(evalPrompt, studentInput);
      const demonstrated = (result.demonstrated as boolean) ?? false;

      if (demonstrated) {
        const sr = context.sessionRecord;
        if (!sr.conceptsProven.includes(conceptId)) {
          sr.conceptsProven.push(conceptId);
          sr.conceptTimeline.push({
            conceptId,
            granuleId: "proficiency-verify",
            earnedAt: new Date().toISOString(),
            attemptNumber: 0,
          });
        }
      }
    }

    // Move to next in queue
    context.proficiencyVerifyIndex += 1;
    if (
      context.proficiencyVerifyIndex < context.proficiencyVerifyQueue.length
    ) {
      return ["", State.PROFICIENCY_VERIFY];
    }

    return this.advance(context);
  }

  private advance(context: StateContext): StateResult {
    // Check for spaced recall trigger
    const proven = getProvenConceptIds(context);
    if (proven.length > 0 && Math.random() < SPACED_RECALL_TRIGGER_CHANCE) {
      const shuffled = [...proven].sort(() => Math.random() - 0.5);
      context.spacedRecallQueue = shuffled.slice(0, SPACED_RECALL_MAX_QUESTIONS);
      context.spacedRecallIndex = 0;
      return ["", State.SPACED_RECALL];
    }

    if (advanceToNextNode(context)) {
      return ["", State.TEACHING];
    }
    return ["", State.METRICS];
  }
}
