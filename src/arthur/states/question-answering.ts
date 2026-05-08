/**
 * QUESTION_ANSWERING — non-interactive bridge state.
 *
 * Answers a student's question mid-lesson and returns to whatever
 * state was interrupted. Tracks consecutive questions and cuts off
 * after the limit with a casual redirect.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { State } from "../core/models";
import { callLlm } from "../core/llm-client";
import { buildQuestionAnswerPrompt } from "../prompts/question-answering";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import { MAX_CONSECUTIVE_QUESTIONS } from "../core/config";

export class QuestionAnsweringState implements BaseState {
  readonly stateId = State.QUESTION_ANSWERING;
  readonly isInteractive = false;

  async execute(context: StateContext): Promise<StateResult> {
    const question = (context.checkpoint.pendingQuestion as string) ?? "";
    const questionContext = (context.checkpoint.questionContext as string) ?? "";
    const isOffTopic = (context.checkpoint.questionIsOffTopic as boolean) ?? false;
    const returnState = context.interruptedFromState ?? State.TEACHING;

    context.consecutiveQuestions += 1;
    const isLastAllowed = context.consecutiveQuestions >= MAX_CONSECUTIVE_QUESTIONS;

    const statePrompt = buildQuestionAnswerPrompt(
      question,
      questionContext,
      isOffTopic,
      isLastAllowed,
    );
    const voiceMode = isOffTopic ? VoiceMode.OFF_TOPIC : VoiceMode.DEEPER_THINKING;
    const systemPrompt = assemblePrompt(statePrompt, voiceMode, context);

    const answer = await callLlm(systemPrompt, `Answer: "${question}"`);

    // Clean up checkpoint
    context.checkpoint.pendingQuestion = null;
    context.checkpoint.questionContext = null;
    context.checkpoint.questionIsOffTopic = null;

    // Set resuming flag so the returning state knows to re-ask its question
    context.checkpoint.resumingVerification = true;

    return [answer, returnState];
  }
}
