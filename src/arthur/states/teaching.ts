/**
 * TEACHING state handler.
 *
 * Interactive state that teaches one chunk of granules.
 *
 * Flow:
 *   1. First call (no student_input): Builds chunk, generates teaching content.
 *   2. Second call (with student_input): Classifies the response and routes:
 *      - Positive / affirmative → proceed to MICRO_VERIFY_ASK
 *      - Confusion / doesn't know → re-explain (up to 2 attempts)
 *      - Clarification / deeper thinking / off-topic / hostile → inline response, stay in TEACHING
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import {
  getCurrentNode,
  getCurrentGranule,
  getActiveMisconceptions,
  addConversationEntry,
} from "../core/context";
import { State } from "../core/models";
import type { Granule } from "../core/models";
import { callLlm } from "../core/llm-client";
import {
  buildTeachingPrompt,
  buildTeachingUserMessage,
  buildReExplainPrompt,
  buildInlineResponsePrompt,
} from "../prompts/teaching";
import type { InlineResponseType } from "../prompts/teaching";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import { classifyInput } from "../voice/voice-classifier";
import {
  CHUNK_MAX_POINTS,
  TEACHING_MAX_CLARIFY_ATTEMPTS,
} from "../core/config";
import { getEffectiveChunkTarget } from "../core/chunk-adapter";

const POSITIVE_PATTERNS = new Set([
  "yes", "yeah", "yep", "ye", "yea", "ya",
  "sure", "ok", "okay", "fine", "makes sense",
  "that makes sense", "got it", "i get it",
  "i understand", "understood", "clear", "all good",
  "mhm", "mm", "uh huh", "cool", "right",
]);

export class TeachingState implements BaseState {
  readonly stateId = State.TEACHING;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.deliverTeaching(context);
    }
    return this.handleResponse(context, studentInput);
  }

  private async deliverTeaching(
    context: StateContext,
  ): Promise<StateResult> {
    context.consecutiveQuestions = 0;
    const chunkGranules = this.buildChunk(context);
    context.currentChunk = chunkGranules.map((g) => g.id);

    // Collect teaching components FIRST — they appear before Arthur's text
    const visibleComponents: import("../core/models").TeachingComponentDecl[] = [];
    for (const granule of chunkGranules) {
      if (granule.teachingComponents) {
        for (const comp of granule.teachingComponents) {
          visibleComponents.push(comp);
          context.pendingComponents.push(comp);
          context.componentHistory.push(comp.type);
        }
      }
    }

    const activeMisconceptions = getActiveMisconceptions(context).map(
      (m) => m.description,
    );

    // Pass visible components to prompt so Arthur knows what's being shown
    const statePrompt = buildTeachingPrompt(
      chunkGranules,
      activeMisconceptions.length > 0 ? activeMisconceptions : undefined,
      visibleComponents.length > 0 ? visibleComponents : undefined,
    );
    const systemPrompt = assemblePrompt(statePrompt, VoiceMode.DEFAULT, context);

    const isFirstChunk =
      Object.keys(context.granuleResults).length === 0 &&
      context.currentNodeIndex === 0;

    const userMessage = buildTeachingUserMessage(
      isFirstChunk,
      isFirstChunk ? context.groundingResponse : "",
    );

    const response = await callLlm(systemPrompt, userMessage);
    addConversationEntry(context, "tutor", response);
    context.questionPosedAt = Date.now();

    return [response, State.TEACHING];
  }

  // ---------------------------------------------------------------------------
  // Response handling — classify student input and route accordingly
  // ---------------------------------------------------------------------------

  private async handleResponse(
    context: StateContext,
    studentInput: string,
  ): Promise<StateResult> {
    // Step 1: Check for positive confirmation (teaching-context-specific)
    const normalised = studentInput.trim().toLowerCase().replace(/[.!?,;:\s]+$/g, "");
    if (POSITIVE_PATTERNS.has(normalised)) {
      return this.proceedToVerify(context);
    }

    // Step 2: Classify with the general voice classifier
    const mode = await classifyInput(studentInput, context, false);

    // Step 3: Route based on classification
    switch (mode) {
      case VoiceMode.DEFAULT:
      case VoiceMode.ENGAGED_CORRECT:
      case VoiceMode.ENGAGED_PARTIAL:
      case VoiceMode.ENGAGED_WRONG:
      case VoiceMode.VAGUE_NOT_WRONG:
      case VoiceMode.UNPROMPTED_CONNECTION:
        // Affirmative or substantive engagement — proceed to verification
        return this.proceedToVerify(context);

      case VoiceMode.DOESNT_KNOW:
      case VoiceMode.SILENT:
        // Confusion, doesn't know, or silent — re-explain
        return this.reExplain(context, studentInput, mode);

      case VoiceMode.ASKS_CLARIFICATION:
        return this.inlineResponse(context, studentInput, "clarification");

      case VoiceMode.DEEPER_THINKING:
        return this.inlineResponse(context, studentInput, "deeper_thinking");

      case VoiceMode.HOSTILE:
        return this.inlineResponse(context, studentInput, "hostile");

      case VoiceMode.OFF_TOPIC:
        return this.inlineResponse(context, studentInput, "off_topic");

      case VoiceMode.CORRECTS_ARTHUR:
        return this.inlineResponse(context, studentInput, "corrects_arthur");

      default:
        // Any unhandled mode — proceed
        return this.proceedToVerify(context);
    }
  }

  private proceedToVerify(context: StateContext): StateResult {
    context.teachingClarifyAttempt = 0;
    if (context.currentChunk.length > 0) {
      context.currentVerifyGranuleId = context.currentChunk[0];
      context.currentVerifyAttempt = 0;
    }
    return ["", State.MICRO_VERIFY_ASK];
  }

  private async reExplain(
    context: StateContext,
    studentInput: string,
    mode: VoiceMode,
  ): Promise<StateResult> {
    context.teachingClarifyAttempt += 1;

    // Ceiling reached — move on regardless
    if (context.teachingClarifyAttempt > TEACHING_MAX_CLARIFY_ATTEMPTS) {
      return this.proceedToVerify(context);
    }

    const chunkGranules = this.getChunkGranules(context);

    const activeMisconceptions = getActiveMisconceptions(context).map(
      (m) => m.description,
    );

    const statePrompt = buildReExplainPrompt(
      chunkGranules,
      context.teachingClarifyAttempt,
      studentInput,
      activeMisconceptions.length > 0 ? activeMisconceptions : undefined,
    );

    const voiceMode = mode === VoiceMode.SILENT ? VoiceMode.SILENT : VoiceMode.DOESNT_KNOW;
    const systemPrompt = assemblePrompt(statePrompt, voiceMode, context);

    const response = await callLlm(
      systemPrompt,
      "Re-explain the content using a different approach.",
    );

    // Do NOT call addConversationEntry — handleInput in state-machine.ts logs it
    return [response, State.TEACHING];
  }

  private async inlineResponse(
    context: StateContext,
    studentInput: string,
    responseType: InlineResponseType,
  ): Promise<StateResult> {
    const chunkGranules = this.getChunkGranules(context);

    const voiceModeMap: Record<InlineResponseType, VoiceMode> = {
      clarification: VoiceMode.ASKS_CLARIFICATION,
      deeper_thinking: VoiceMode.DEEPER_THINKING,
      off_topic: VoiceMode.OFF_TOPIC,
      hostile: VoiceMode.HOSTILE,
      corrects_arthur: VoiceMode.CORRECTS_ARTHUR,
    };

    const statePrompt = buildInlineResponsePrompt(
      chunkGranules,
      studentInput,
      responseType,
    );
    const systemPrompt = assemblePrompt(statePrompt, voiceModeMap[responseType], context);

    const response = await callLlm(
      systemPrompt,
      `Respond to the student's ${responseType} input.`,
    );

    // Do NOT call addConversationEntry — handleInput in state-machine.ts logs it
    return [response, State.TEACHING];
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  private getChunkGranules(context: StateContext): Granule[] {
    const node = getCurrentNode(context);
    return context.currentChunk
      .map((id) => node.granules.find((g) => g.id === id))
      .filter((g): g is Granule => g !== undefined);
  }

  private buildChunk(context: StateContext): Granule[] {
    const node = getCurrentNode(context);
    const chunk: Granule[] = [];
    let totalPoints = 0;
    const chunkTarget = getEffectiveChunkTarget(context);

    let idx = context.currentGranuleIndex;
    while (idx < node.granules.length) {
      const granule = node.granules[idx];

      if (
        context.granulesToSkip.includes(granule.id) ||
        !context.granulesToTeach.includes(granule.id)
      ) {
        idx++;
        continue;
      }

      if (totalPoints > 0 && totalPoints + granule.points > CHUNK_MAX_POINTS) {
        break;
      }

      chunk.push(granule);
      totalPoints += granule.points;

      if (totalPoints >= chunkTarget) {
        break;
      }

      idx++;
    }

    if (chunk.length === 0) {
      chunk.push(getCurrentGranule(context));
    }

    return chunk;
  }
}
