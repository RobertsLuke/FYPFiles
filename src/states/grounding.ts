/**
 * GROUNDING state handler.
 *
 * Opens the lesson with a single probe question. Purely diagnostic.
 *
 * Flow:
 *   1. First call (no student_input): LLM generates opening probe question.
 *   2. Second call (with student_input): Captures response, transitions to SKIP_LOGIC.
 */

import type { BaseState, StateResult } from "./types";
import { addConversationEntry } from "../core/context";
import type { StateContext } from "../core/context";
import { State } from "../core/models";
import { callLlm } from "../core/llm-client";
import { buildGroundingPrompt } from "../prompts/grounding";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";

export class GroundingState implements BaseState {
  readonly stateId = State.GROUNDING;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.generateProbe(context);
    }
    return this.captureResponse(context, studentInput);
  }

  private async generateProbe(
    context: StateContext,
  ): Promise<StateResult> {
    const lesson = context.lesson;
    const nodeSummaries = lesson.nodes.map((n) => n.title);

    const statePrompt = buildGroundingPrompt(lesson.title, nodeSummaries);
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT, context);

    const response = await callLlm(
      systemPrompt,
      "Generate the opening grounding question for this lesson.",
    );

    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();
    return [response, State.GROUNDING];
  }

  private captureResponse(
    context: StateContext,
    studentInput: string,
  ): StateResult {
    context.groundingResponse = studentInput;
    return ["", State.SKIP_LOGIC];
  }
}
