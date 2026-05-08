/**
 * MICRO_VERIFY_ASK state handler.
 *
 * Interactive state that asks a verification question.
 * On first call, attempts to generate an interactive component via LLM.
 * Falls back to a text-based question if component generation fails.
 *
 * Flow:
 *   1. First call (no student_input): Generates the verification question
 *      (as a component or text).
 *   2. Second call (with student_input): Captures answer, moves to EVALUATE.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import {
  getGranuleById,
  getCurrentGranule,
  addConversationEntry,
} from "../core/context";
import { State } from "../core/models";
import { callLlm } from "../core/llm-client";
import { buildMicroVerifyAskPrompt } from "../prompts/micro-verify-ask";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import {
  pickVerificationComponent,
  toComponentDecl,
} from "../core/verification-component-picker";

export class MicroVerifyAskState implements BaseState {
  readonly stateId = State.MICRO_VERIFY_ASK;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.askQuestion(context);
    }
    return this.captureAnswer(context);
  }

  private async askQuestion(
    context: StateContext,
  ): Promise<StateResult> {
    let granule = getGranuleById(context, context.currentVerifyGranuleId);
    if (!granule) {
      granule = getCurrentGranule(context);
      context.currentVerifyGranuleId = granule.id;
    }

    const isRetry = context.currentVerifyAttempt > 0;

    // Try LLM-picked verification component (not on retries — use text for retries)
    if (!isRetry) {
      try {
        const recentTypes = context.componentHistory.slice(-3);
        const result = await pickVerificationComponent(
          granule.concepts,
          recentTypes,
        );

        if (result) {
          const decl = toComponentDecl(result);
          context.pendingComponents.push(decl);
          context.componentHistory.push(result.type);
          // Store component info so evaluate state knows format
          context.checkpoint.activeVerificationComponent = result;

          addConversationEntry(context, "tutor", `[Verification: ${result.type}]`);
          context.questionPosedAt = Date.now();
          return ["", State.MICRO_VERIFY_ASK];
        }
      } catch (err) {
        console.warn("Verification component picker failed, falling back to text:", err);
      }
    }

    // Fallback: text-based question
    const statePrompt = buildMicroVerifyAskPrompt(
      granule,
      isRetry,
      context.currentVerifyAttempt + 1,
    );
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT);

    const response = await callLlm(
      systemPrompt,
      "Ask the verification question now.",
    );

    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();
    return [response, State.MICRO_VERIFY_ASK];
  }

  private captureAnswer(context: StateContext): StateResult {
    context.currentVerifyAttempt += 1;
    return ["", State.MICRO_VERIFY_EVALUATE];
  }
}
