/**
 * MACRO_VERIFY state handler.
 *
 * Interactive. Asks a cross-granule short-answer question spanning
 * concepts from granules the student has actually been taught in this node.
 *
 * Flow:
 *   1. First call (no input): generates the macro question via LLM.
 *   2. Second call (with input): evaluates, records proficiencies, transitions.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { addConversationEntry } from "../core/context";
import { State } from "../core/models";
import type { Node, Concept } from "../core/models";
import { callLlm, callLlmEvaluation } from "../core/llm-client";
import {
  buildMacroVerifyPrompt,
  buildMacroVerifyEvalPrompt,
} from "../prompts/macro-verify";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import { MACRO_VERIFY_MAX_ATTEMPTS } from "../core/config";

export class MacroVerifyState implements BaseState {
  readonly stateId = State.MACRO_VERIFY;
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

  private getNode(context: StateContext): Node {
    return context.lesson.nodes.find(
      (n) => n.id === context.macroVerifyNodeId,
    ) ?? context.lesson.nodes[context.currentNodeIndex];
  }

  /**
   * Get only concepts from granules that were actually taught (not skipped).
   */
  private getTaughtConcepts(context: StateContext, node: Node): Concept[] {
    const concepts: Concept[] = [];
    for (const granule of node.granules) {
      // Skip granules that were skipped via grounding
      if (context.granulesToSkip.includes(granule.id)) continue;
      // Only include granules that have been through the teaching/verify loop
      if (context.granuleResults[granule.id] || context.granulesToTeach.includes(granule.id)) {
        concepts.push(...granule.concepts);
      }
    }
    return concepts;
  }

  private async askQuestion(context: StateContext): Promise<StateResult> {
    const node = this.getNode(context);
    const taughtConcepts = this.getTaughtConcepts(context, node);

    if (taughtConcepts.length === 0) {
      // Nothing to macro verify — skip
      return ["", State.PROFICIENCY_CHECKPOINT];
    }

    const statePrompt = buildMacroVerifyPrompt(node, taughtConcepts);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT, context);

    const response = await callLlm(
      systemPrompt,
      "Ask the macro verification question now.",
    );

    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();
    return [response, State.MACRO_VERIFY];
  }

  private async evaluateAnswer(
    context: StateContext,
    studentInput: string,
  ): Promise<StateResult> {
    context.macroVerifyAttempt += 1;
    const node = this.getNode(context);
    const taughtConcepts = this.getTaughtConcepts(context, node);

    const evalPrompt = buildMacroVerifyEvalPrompt(node, taughtConcepts);
    const evaluation = await callLlmEvaluation(evalPrompt, studentInput);

    const demonstrated = (evaluation.concepts_demonstrated as string[]) ?? [];
    const passed = (evaluation.passed as boolean) ?? false;

    // Record newly proven concepts
    const sr = context.sessionRecord;
    for (const conceptId of demonstrated) {
      if (!sr.conceptsProven.includes(conceptId)) {
        sr.conceptsProven.push(conceptId);
        sr.conceptTimeline.push({
          conceptId,
          granuleId: node.id,
          earnedAt: new Date().toISOString(),
          attemptNumber: context.macroVerifyAttempt,
        });
      }
    }

    if (passed || context.macroVerifyAttempt >= MACRO_VERIFY_MAX_ATTEMPTS) {
      const feedback = passed
        ? "Great work pulling all of that together."
        : "Good effort. Let's move on and we can come back to anything you missed.";
      return [feedback, State.PROFICIENCY_CHECKPOINT];
    }

    // Retry
    const statePrompt = buildMacroVerifyPrompt(node, taughtConcepts);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.ENGAGED_PARTIAL, context);
    const retryResponse = await callLlm(
      systemPrompt,
      "The student's answer was partial. Acknowledge what they got right, then re-ask focusing on what was missed.",
    );

    addConversationEntry(context, "tutor", retryResponse);
    return [retryResponse, State.MACRO_VERIFY];
  }
}
