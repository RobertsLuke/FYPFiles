/**
 * MICRO_VERIFY_EVALUATE state handler.
 *
 * Non-interactive. Evaluates the student's verification answer, records results,
 * handles misconceptions, generates feedback, and determines next state.
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import {
  getGranuleById,
  advanceToNextGranule,
} from "../core/context";
import {
  State,
  FailureType,
  LanguageSignal,
  createGranuleResult,
  MisconceptionStatus,
  createMisconceptionRecord,
  recordOccurrence,
  resurfaceMisconception,
} from "../core/models";
import type { WeaknessLog } from "../core/models";
import { callLlmEvaluation, callLlm } from "../core/llm-client";
import {
  buildMicroVerifyEvalPrompt,
  buildMicroVerifyEvalUserMessage,
  buildFeedbackPrompt,
} from "../prompts/micro-verify-eval";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";
import { classifyInput } from "../voice/voice-classifier";
import { MICRO_VERIFY_MAX_ATTEMPTS } from "../core/config";
import { updateChunkingPreference } from "../core/chunk-adapter";

export class MicroVerifyEvaluateState implements BaseState {
  readonly stateId = State.MICRO_VERIFY_EVALUATE;
  readonly isInteractive = false;

  async execute(context: StateContext): Promise<StateResult> {
    const granule = getGranuleById(context, context.currentVerifyGranuleId)!;
    const studentResponse = context.lastStudentMessage;
    const attempt = context.currentVerifyAttempt;

    // Fast path: component already determined correctness
    if (studentResponse.startsWith("[COMPONENT:")) {
      return this.handleComponentResult(context, granule, studentResponse);
    }

    const isFinal = attempt >= MICRO_VERIFY_MAX_ATTEMPTS;

    // Step 1: Evaluate via LLM (text-based answers)
    const evalPrompt = buildMicroVerifyEvalPrompt(granule);
    const evalMessage = buildMicroVerifyEvalUserMessage(
      studentResponse,
      attempt,
    );
    const evaluation = await callLlmEvaluation(evalPrompt, evalMessage);

    const conceptsAchieved = (evaluation.marks_achieved as string[]) ?? [];
    const conceptsMissed = (evaluation.marks_missed as string[]) ?? [];
    const passed = (evaluation.passed as boolean) ?? false;
    const failureTypeStr = evaluation.failure_type as string | null;
    const misconception = evaluation.misconception_detected as string | null;
    const evalNotes = (evaluation.evaluation_notes as string) ?? "";

    const failureMap: Record<string, FailureType> = {
      recall: FailureType.RECALL,
      confusion: FailureType.CONFUSION,
      comprehension: FailureType.COMPREHENSION,
    };
    const failureType = failureTypeStr
      ? failureMap[failureTypeStr] ?? null
      : null;

    // Step 2: Record result
    if (!context.granuleResults[granule.id]) {
      context.granuleResults[granule.id] = createGranuleResult(granule.id);
    }
    const result = context.granuleResults[granule.id];

    // Determine voice mode early so we can derive language signal for the attempt
    const voiceMode = await this.determineVoiceMode(
      context,
      passed,
      conceptsAchieved,
      conceptsMissed,
      isFinal,
    );
    const languageSignal = this.voiceModeToLanguageSignal(voiceMode);

    result.attempts.push({
      attemptNumber: attempt,
      conceptsAchieved,
      conceptsMissed,
      studentResponse,
      evaluationNotes: evalNotes,
      timestamp: new Date().toISOString(),
      responseTimeMs: context.lastResponseTimeMs,
      languageSignal,
    });
    result.failureType = failureType;
    result.passed = passed;

    // Update session record aggregates
    const sr = context.sessionRecord;
    sr.totalAttempts += 1;
    sr.totalResponseTimeMs += context.lastResponseTimeMs;
    sr.averageResponseTimeMs = sr.totalResponseTimeMs / sr.totalAttempts;
    sr.languageSignalCounts[languageSignal] += 1;

    // Accumulate newly proven concepts into session record
    for (const conceptId of conceptsAchieved) {
      if (!sr.conceptsProven.includes(conceptId)) {
        sr.conceptsProven.push(conceptId);
        sr.conceptTimeline.push({
          conceptId,
          granuleId: granule.id,
          earnedAt: new Date().toISOString(),
          attemptNumber: attempt,
        });
      }
    }

    // Step 3: Handle misconception
    if (misconception) {
      this.handleMisconception(
        context,
        granule.id,
        studentResponse,
        misconception,
      );
    }

    // Step 4: Generate feedback + determine next state
    if (passed) {
      return this.handlePass(
        context,
        granule,
        conceptsAchieved,
        studentResponse,
        voiceMode,
      );
    } else if (!isFinal) {
      return this.handlePartialFirstAttempt(
        context,
        granule,
        conceptsAchieved,
        conceptsMissed,
        failureTypeStr,
        attempt,
        studentResponse,
        voiceMode,
      );
    } else {
      return this.handleFinalAttemptFail(
        context,
        granule,
        conceptsAchieved,
        conceptsMissed,
        failureTypeStr,
        attempt,
        studentResponse,
        voiceMode,
      );
    }
  }

  private async handlePass(
    context: StateContext,
    granule: ReturnType<typeof getGranuleById>,
    conceptsAchieved: string[],
    studentResponse: string,
    voiceMode: VoiceMode,
  ): Promise<StateResult> {
    const statePrompt = buildFeedbackPrompt(
      granule!,
      conceptsAchieved,
      [],
      null,
      context.currentVerifyAttempt,
      false,
      studentResponse,
    );
    const systemPrompt = assemblePrompt(statePrompt, voiceMode, context);
    const feedback = await callLlm(
      systemPrompt,
      "Generate brief positive feedback.",
    );
    const nextState = this.determineAdvanceState(context);
    return [feedback, nextState];
  }

  private async handlePartialFirstAttempt(
    context: StateContext,
    granule: ReturnType<typeof getGranuleById>,
    conceptsAchieved: string[],
    conceptsMissed: string[],
    failureTypeStr: string | null,
    attempt: number,
    studentResponse: string,
    voiceMode: VoiceMode,
  ): Promise<StateResult> {
    const statePrompt = buildFeedbackPrompt(
      granule!,
      conceptsAchieved,
      conceptsMissed,
      failureTypeStr,
      attempt,
      false,
      studentResponse,
    );
    const systemPrompt = assemblePrompt(statePrompt, voiceMode, context);
    const feedback = await callLlm(
      systemPrompt,
      "Generate feedback and offer a retry.",
    );
    return [feedback, State.MICRO_VERIFY_ASK];
  }

  private async handleFinalAttemptFail(
    context: StateContext,
    granule: ReturnType<typeof getGranuleById>,
    conceptsAchieved: string[],
    conceptsMissed: string[],
    failureTypeStr: string | null,
    attempt: number,
    studentResponse: string,
    voiceMode: VoiceMode,
  ): Promise<StateResult> {
    const category = failureTypeStr === "comprehension" ? 2 : 1;
    const weakness: WeaknessLog = {
      granuleId: granule!.id,
      category,
      gotRight: conceptsAchieved,
      missed: conceptsMissed,
      nature: `Failed after ${attempt} attempts. Type: ${failureTypeStr ?? "unknown"}`,
      strategiesTried: [],
      patternLinks: [],
    };
    context.weaknessLogs.push(weakness);

    const result = context.granuleResults[granule!.id];
    result.deferred = true;

    const statePrompt = buildFeedbackPrompt(
      granule!,
      conceptsAchieved,
      conceptsMissed,
      failureTypeStr,
      attempt,
      true,
      studentResponse,
    );
    const systemPrompt = assemblePrompt(statePrompt, voiceMode, context);
    const feedback = await callLlm(
      systemPrompt,
      "Generate feedback. Reassure we will revisit this later.",
    );

    const nextState = this.determineAdvanceState(context);
    return [feedback, nextState];
  }

  private voiceModeToLanguageSignal(mode: VoiceMode): LanguageSignal {
    switch (mode) {
      case VoiceMode.ENGAGED_CORRECT:
      case VoiceMode.UNPROMPTED_CONNECTION:
        return LanguageSignal.CONFIDENT;
      case VoiceMode.ENGAGED_PARTIAL:
      case VoiceMode.VAGUE_NOT_WRONG:
        return LanguageSignal.TENTATIVE;
      case VoiceMode.DOESNT_KNOW:
      case VoiceMode.ASKS_CLARIFICATION:
        return LanguageSignal.CONFUSED;
      default:
        return LanguageSignal.NEUTRAL;
    }
  }

  private async determineVoiceMode(
    context: StateContext,
    passed: boolean,
    conceptsAchieved: string[],
    conceptsMissed: string[],
    isFinal: boolean,
  ): Promise<VoiceMode> {
    const studentInput = context.lastStudentMessage;
    const inputMode = await classifyInput(studentInput, context, false);

    if (
      ([
        VoiceMode.HOSTILE,
        VoiceMode.DOESNT_KNOW,
        VoiceMode.OFF_TOPIC,
        VoiceMode.SILENT,
        VoiceMode.ASKS_CLARIFICATION,
      ] as string[]).includes(inputMode)
    ) {
      return inputMode;
    }

    if (isFinal && conceptsMissed.length > 0) return VoiceMode.MILESTONE;
    if (passed) return VoiceMode.ENGAGED_CORRECT;
    if (conceptsAchieved.length > 0 && conceptsMissed.length > 0)
      return VoiceMode.ENGAGED_PARTIAL;
    if (conceptsAchieved.length === 0) return VoiceMode.ENGAGED_WRONG;
    return VoiceMode.ENGAGED_PARTIAL;
  }

  private determineAdvanceState(context: StateContext): State {
    const chunk = context.currentChunk;
    const currentIdx = chunk.indexOf(context.currentVerifyGranuleId);

    if (currentIdx >= 0 && currentIdx < chunk.length - 1) {
      context.currentVerifyGranuleId = chunk[currentIdx + 1];
      context.currentVerifyAttempt = 0;
      return State.MICRO_VERIFY_ASK;
    }

    // Chunk complete — update adaptive chunking preference
    updateChunkingPreference(context);

    if (advanceToNextGranule(context)) {
      context.currentVerifyAttempt = 0;
      return State.TEACHING;
    }

    // Node granules exhausted — go to MACRO_VERIFY for this node
    const currentNode = context.lesson.nodes[context.currentNodeIndex];
    context.macroVerifyNodeId = currentNode.id;
    context.macroVerifyAttempt = 0;
    return State.MACRO_VERIFY;
  }

  private handleMisconception(
    context: StateContext,
    granuleId: string,
    studentResponse: string,
    description: string,
  ): void {
    const occurrence = {
      granuleId,
      studentResponse,
      description,
      timestamp: new Date().toISOString(),
    };

    for (const m of context.misconceptions) {
      if (m.description.toLowerCase() === description.toLowerCase()) {
        if (m.status === MisconceptionStatus.RESOLVED) {
          resurfaceMisconception(m, occurrence);
        } else {
          recordOccurrence(m, occurrence);
        }
        return;
      }
    }

    const record = createMisconceptionRecord(
      `m-${context.misconceptions.length + 1}`,
      description,
      granuleId,
    );
    recordOccurrence(record, occurrence);
    context.misconceptions.push(record);
  }

  /**
   * Fast path for component-based verification.
   * The component already determined correctness — skip LLM evaluation.
   * Only marks the specific concept(s) the component tested, not all.
   * Returns brief feedback as a separate message.
   */
  private async handleComponentResult(
    context: StateContext,
    granule: ReturnType<typeof getGranuleById>,
    response: string,
  ): Promise<StateResult> {
    const correct = response.startsWith("[COMPONENT:CORRECT]");

    // Record granule result
    if (!context.granuleResults[granule!.id]) {
      context.granuleResults[granule!.id] = createGranuleResult(granule!.id);
    }
    const result = context.granuleResults[granule!.id];

    // Determine which concept(s) the component actually tested.
    // The LLM-generated component targets specific concepts — try to identify
    // them from the component info stored in checkpoint.
    const testedConceptIds = this.identifyTestedConcepts(context, granule!);
    const conceptsAchieved = correct ? testedConceptIds : [];
    const conceptsMissed = correct ? [] : testedConceptIds;

    result.attempts.push({
      attemptNumber: context.currentVerifyAttempt,
      conceptsAchieved,
      conceptsMissed,
      studentResponse: response,
      evaluationNotes: correct ? "Component verified correct" : "Component verified incorrect",
      timestamp: new Date().toISOString(),
      responseTimeMs: context.lastResponseTimeMs,
      languageSignal: correct ? LanguageSignal.CONFIDENT : LanguageSignal.TENTATIVE,
    });

    // Only mark passed if ALL concepts in granule are now proven
    const allConceptIds = granule!.concepts.map((c) => c.id);
    const sr = context.sessionRecord;

    if (correct) {
      for (const conceptId of testedConceptIds) {
        if (!sr.conceptsProven.includes(conceptId)) {
          sr.conceptsProven.push(conceptId);
          sr.conceptTimeline.push({
            conceptId,
            granuleId: granule!.id,
            earnedAt: new Date().toISOString(),
            attemptNumber: context.currentVerifyAttempt,
          });
        }
      }
    }

    // Granule passes only if every concept has been proven
    const allProven = allConceptIds.every((id) => sr.conceptsProven.includes(id));
    result.passed = allProven;

    sr.totalAttempts += 1;

    // Clear the active verification component
    context.checkpoint.activeVerificationComponent = null;

    // Brief feedback
    const feedback = correct
      ? "Nice one."
      : "No worries, we can come back to that.";

    const nextState = this.determineAdvanceState(context);
    return [feedback, nextState];
  }

  /**
   * Try to identify which concept(s) the verification component actually tested.
   * Falls back to the first concept in the granule if we can't determine it.
   */
  private identifyTestedConcepts(
    context: StateContext,
    granule: NonNullable<ReturnType<typeof getGranuleById>>,
  ): string[] {
    // Check if the component had a targetsConcept field
    const comp = context.checkpoint.activeVerificationComponent as
      | { type: string; props: Record<string, unknown> }
      | null;

    if (comp?.props?.targetsConcept) {
      return [comp.props.targetsConcept as string];
    }

    // Try to match the component question against concept details
    const question = (comp?.props?.question as string) ??
                     (comp?.props?.sentence as string) ?? "";
    if (question) {
      for (const concept of granule.concepts) {
        // Check if the question content relates to this specific concept
        const detailWords = concept.detail.toLowerCase().split(/\s+/);
        const questionLower = question.toLowerCase();
        const matchCount = detailWords.filter((w) => w.length > 3 && questionLower.includes(w)).length;
        if (matchCount >= 2) {
          return [concept.id];
        }
      }
    }

    // Fallback: just the first concept (better than all of them)
    return granule.concepts.length > 0 ? [granule.concepts[0].id] : [];
  }
}
