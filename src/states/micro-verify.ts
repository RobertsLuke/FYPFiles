/**
 * MICRO_VERIFY state — unified granule verification loop.
 *
 * Manages the full verification flow for a single granule:
 *   1. Component question (1, sometimes 2) targeting specific concept(s)
 *   2. Feedback on component answer
 *   3. Text follow-up covering remaining concepts — evaluate generously
 *   4. More component or text as needed — never two components back-to-back
 *   5. Consolidated feedback when granule is done or max questions reached
 *
 * Rules:
 *   - Don't do two components back-to-back. Alternate with text.
 *   - Credit any concept demonstrated in any answer, even if not asked.
 *   - Exit early if all concepts proven.
 *   - Max ~3 questions per granule before moving on.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import {
  getGranuleById,
  getCurrentGranule,
  addConversationEntry,
} from "../core/context";
import {
  State,
  LanguageSignal,
  createGranuleResult,
} from "../core/models";
import type { Granule, Concept } from "../core/models";
import { callLlm, callLlmStructured } from "../core/llm-client";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import {
  pickVerificationComponent,
  toComponentDecl,
} from "../core/verification-component-picker";
import { advanceToNextGranule } from "../core/context";
import { updateChunkingPreference } from "../core/chunk-adapter";
import { detectQuestionInAnswer, classifyInput } from "../voice/voice-classifier";

const MAX_VERIFY_QUESTIONS = 3;

export class MicroVerifyState implements BaseState {
  readonly stateId = State.MICRO_VERIFY_ASK;
  readonly isInteractive = true;

  async execute(
    context: StateContext,
    studentInput?: string,
  ): Promise<StateResult> {
    if (studentInput === undefined) {
      return this.initOrAskNext(context);
    }
    return this.handleAnswer(context, studentInput);
  }

  // ---------------------------------------------------------------------------
  // Init / Ask
  // ---------------------------------------------------------------------------

  private async initOrAskNext(context: StateContext): Promise<StateResult> {
    // Resuming after answering a student's question — re-ask the same question
    if (context.checkpoint.resumingVerification) {
      context.checkpoint.resumingVerification = null;
      context.questionPosedAt = Date.now();
      return ["Right, back to the question.", State.MICRO_VERIFY_ASK];
    }

    let granule = getGranuleById(context, context.currentVerifyGranuleId);
    if (!granule) {
      granule = getCurrentGranule(context);
      context.currentVerifyGranuleId = granule.id;
    }

    // First entry into this granule's verify loop — set up
    if (context.verifyQuestionsAsked === 0) {
      context.verifyUnprovenConcepts = granule.concepts.map((c) => c.id);
      context.verifyPhase = "component";
      context.verifyLastWasComponent = false;
    }

    // All concepts proven — consolidate and advance
    if (context.verifyUnprovenConcepts.length === 0) {
      return this.consolidateAndAdvance(context, granule);
    }

    // Max questions reached — consolidate whatever we have
    if (context.verifyQuestionsAsked >= MAX_VERIFY_QUESTIONS) {
      return this.consolidateAndAdvance(context, granule);
    }

    // Decide: component or text?
    const useComponent = !context.verifyLastWasComponent &&
      context.verifyQuestionsAsked < MAX_VERIFY_QUESTIONS;

    if (useComponent) {
      return this.askComponent(context, granule);
    }
    return this.askText(context, granule);
  }

  private async askComponent(
    context: StateContext,
    granule: Granule,
  ): Promise<StateResult> {
    // Pick a random unproven concept for the component
    const randomIdx = Math.floor(Math.random() * context.verifyUnprovenConcepts.length);
    const conceptId = context.verifyUnprovenConcepts[randomIdx];
    const concept = granule.concepts.find((c) => c.id === conceptId);

    if (!concept) {
      return this.askText(context, granule);
    }

    try {
      const recentTypes = context.componentHistory.slice(-3);
      const result = await pickVerificationComponent(
            [concept], recentTypes, context.lesson.title, granule.teach, context.lesson.lessonType,
          );

      if (result) {
        context.pendingComponents.push(toComponentDecl(result));
        context.componentHistory.push(result.type);
        context.checkpoint.activeVerificationComponent = result;
        context.checkpoint.testedConceptId = conceptId;

        context.verifyLastWasComponent = true;
        context.verifyQuestionsAsked += 1;
        context.questionPosedAt = Date.now();
        return ["", State.MICRO_VERIFY_ASK];
      }
    } catch {
      // Fall through to text
    }

    return this.askText(context, granule);
  }

  private async askText(
    context: StateContext,
    granule: Granule,
  ): Promise<StateResult> {
    const unproven = context.verifyUnprovenConcepts;
    const concepts = unproven
      .map((id) => granule.concepts.find((c) => c.id === id))
      .filter((c): c is Concept => c !== undefined);

    const conceptList = concepts.map((c) => `- ${c.detail}`).join("\n");

    const prompt = `You are asking a follow-up verification question to the student.

## Concepts still to check
${conceptList}

## Instructions
Ask ONE conversational question that gives the student a chance to demonstrate these concepts. If there are multiple, phrase it so a natural answer would cover several of them. Keep it brief and direct. Do not use em dashes.`;

    const systemPrompt = assemblePrompt(prompt, VoiceMode.DEFAULT, context);
    const response = await callLlm(systemPrompt, "Ask the follow-up question.");

    addConversationEntry(context, "tutor", response);
    context.verifyLastWasComponent = false;
    context.verifyQuestionsAsked += 1;
    context.questionPosedAt = Date.now();
    return [response, State.MICRO_VERIFY_ASK];
  }

  // ---------------------------------------------------------------------------
  // Handle answers
  // ---------------------------------------------------------------------------

  private async handleAnswer(
    context: StateContext,
    studentInput: string,
  ): Promise<StateResult> {
    const granule = getGranuleById(context, context.currentVerifyGranuleId)!;

    // Ensure granule result exists
    if (!context.granuleResults[granule.id]) {
      context.granuleResults[granule.id] = createGranuleResult(granule.id);
    }

    // Component answer — bypass question detection, reset question counter
    if (studentInput.startsWith("[COMPONENT:")) {
      context.consecutiveQuestions = 0;
      return this.handleComponentAnswer(context, granule, studentInput);
    }

    // Code exercise answer — needs LLM evaluation, strip prefix
    if (studentInput.startsWith("[CODE]")) {
      context.consecutiveQuestions = 0;
      const code = studentInput.replace(/^\[CODE\]\n?/, "");
      return this.handleTextAnswer(context, granule, code);
    }

    // Check if input is a question rather than an answer
    const { hasQuestion, isOnlyQuestion } = detectQuestionInAnswer(studentInput);

    if (isOnlyQuestion) {
      // Pure question — pause verification and answer it
      const classification = await classifyInput(studentInput, context, false);

      const isOffTopic = classification === VoiceMode.OFF_TOPIC ||
        classification === VoiceMode.HOSTILE ||
        classification === VoiceMode.PERSONAL_QUESTION;

      context.interruptedFromState = State.MICRO_VERIFY_ASK;
      context.checkpoint.pendingQuestion = studentInput;
      context.checkpoint.questionIsOffTopic = isOffTopic;
      context.checkpoint.questionContext = `Verification for: ${granule.teach}`;
      // Don't increment verifyQuestionsAsked — not an answer attempt
      return ["", State.QUESTION_ANSWERING];
    }

    if (hasQuestion) {
      // Answer with a question embedded — store for feedback enrichment
      context.checkpoint.embeddedQuestion = studentInput;
    }

    // Student gave an actual answer — reset question counter
    context.consecutiveQuestions = 0;

    // Text answer — evaluate generously against ALL unproven concepts
    return this.handleTextAnswer(context, granule, studentInput);
  }

  private handleComponentAnswer(
    context: StateContext,
    granule: Granule,
    response: string,
  ): StateResult {
    const correct = response.startsWith("[COMPONENT:CORRECT]");
    const testedConceptId = (context.checkpoint.testedConceptId as string) ?? null;

    const conceptsProven: string[] = [];
    const conceptsMissed: string[] = [];

    if (correct && testedConceptId) {
      this.markConceptProven(context, granule.id, testedConceptId);
      context.verifyUnprovenConcepts = context.verifyUnprovenConcepts
        .filter((id) => id !== testedConceptId);
      conceptsProven.push(testedConceptId);
    } else if (testedConceptId) {
      conceptsMissed.push(testedConceptId);
    }

    // Record attempt
    const result = context.granuleResults[granule.id];
    result.attempts.push({
      attemptNumber: context.verifyQuestionsAsked,
      conceptsAchieved: conceptsProven,
      conceptsMissed,
      studentResponse: response,
      evaluationNotes: `Component: ${correct ? "correct" : "incorrect"}`,
      timestamp: new Date().toISOString(),
      responseTimeMs: context.lastResponseTimeMs,
      languageSignal: correct ? LanguageSignal.CONFIDENT : LanguageSignal.TENTATIVE,
    });

    context.checkpoint.activeVerificationComponent = null;
    context.checkpoint.testedConceptId = null;
    context.sessionRecord.totalAttempts += 1;

    // Route through feedback bridge
    return this.routeToFeedback(context, granule, conceptsProven, conceptsMissed);
  }

  private async handleTextAnswer(
    context: StateContext,
    granule: Granule,
    studentInput: string,
  ): Promise<StateResult> {
    const unprovenConcepts = context.verifyUnprovenConcepts
      .map((id) => granule.concepts.find((c) => c.id === id))
      .filter((c): c is Concept => c !== undefined);

    const conceptList = unprovenConcepts
      .map((c) => `- ${c.id}: ${c.detail}`)
      .join("\n");

    const evalResult = await callLlmStructured(
      `Evaluate which concepts the student demonstrated in their answer.
Be generous: if the student shows understanding of a concept even without exact terminology, credit it.

## Concepts to check
${conceptList}

Return JSON: { "demonstrated": ["concept-id-1", ...], "not_demonstrated": ["concept-id-2", ...] }`,
      studentInput,
      { temperature: 0.1, maxTokens: 300 },
    );

    const demonstrated = (evalResult.demonstrated as string[]) ?? [];
    const notDemonstrated = (evalResult.not_demonstrated as string[]) ?? [];

    for (const conceptId of demonstrated) {
      this.markConceptProven(context, granule.id, conceptId);
      context.verifyUnprovenConcepts = context.verifyUnprovenConcepts
        .filter((id) => id !== conceptId);
    }

    const result = context.granuleResults[granule.id];
    result.attempts.push({
      attemptNumber: context.verifyQuestionsAsked,
      conceptsAchieved: demonstrated,
      conceptsMissed: notDemonstrated,
      studentResponse: studentInput,
      evaluationNotes: `Text eval: ${demonstrated.length} proven, ${notDemonstrated.length} remaining`,
      timestamp: new Date().toISOString(),
      responseTimeMs: context.lastResponseTimeMs,
      languageSignal: demonstrated.length > 0 ? LanguageSignal.CONFIDENT : LanguageSignal.TENTATIVE,
    });

    context.sessionRecord.totalAttempts += 1;

    return this.routeToFeedback(context, granule, demonstrated, notDemonstrated);
  }

  /**
   * Set up feedback context and route to VERIFY_FEEDBACK bridge.
   * The bridge generates feedback as its own message, then chains to the next state.
   */
  private routeToFeedback(
    context: StateContext,
    granule: Granule,
    conceptsProven: string[],
    conceptsMissed: string[],
  ): StateResult {
    const done = context.verifyUnprovenConcepts.length === 0 ||
      context.verifyQuestionsAsked >= MAX_VERIFY_QUESTIONS;

    context.verifyFeedbackConceptsProven = conceptsProven;
    context.verifyFeedbackConceptsMissed = conceptsMissed;
    context.verifyFeedbackGranuleComplete = done;

    if (done) {
      // Mark granule and determine where to go after feedback
      const allProven = granule.concepts.every((c) =>
        context.sessionRecord.conceptsProven.includes(c.id),
      );
      const result = context.granuleResults[granule.id];
      if (result) {
        result.passed = allProven;
        if (!allProven) result.deferred = true;
      }

      // Reset verify loop for next granule
      context.verifyQuestionsAsked = 0;
      context.verifyUnprovenConcepts = [];
      context.verifyLastWasComponent = false;
      context.verifyPhase = "component";

      context.verifyFeedbackNextState = this.advanceAfterGranule(context);
    } else {
      // More questions to ask — come back to MICRO_VERIFY_ASK after feedback
      context.verifyFeedbackNextState = State.MICRO_VERIFY_ASK;
    }

    return ["", State.VERIFY_FEEDBACK];
  }

  /** Determine next state after a granule is complete. Separated from routeToFeedback for clarity. */
  private advanceAfterGranule(context: StateContext): State {
    const chunk = context.currentChunk;
    const currentIdx = chunk.indexOf(context.currentVerifyGranuleId);

    if (currentIdx >= 0 && currentIdx < chunk.length - 1) {
      context.currentVerifyGranuleId = chunk[currentIdx + 1];
      return State.MICRO_VERIFY_ASK;
    }

    updateChunkingPreference(context);

    if (advanceToNextGranule(context)) {
      return State.TEACHING;
    }

    return State.PROFICIENCY_CHECKPOINT;
  }

  private consolidateAndAdvance(
    context: StateContext,
    granule: Granule,
  ): StateResult {
    const conceptsMissed = [...context.verifyUnprovenConcepts];
    return this.routeToFeedback(context, granule, [], conceptsMissed);
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  private markConceptProven(
    context: StateContext,
    granuleId: string,
    conceptId: string,
  ): void {
    const sr = context.sessionRecord;
    if (!sr.conceptsProven.includes(conceptId)) {
      sr.conceptsProven.push(conceptId);
      sr.conceptTimeline.push({
        conceptId,
        granuleId,
        earnedAt: new Date().toISOString(),
        attemptNumber: context.verifyQuestionsAsked,
      });
    }
  }

}
