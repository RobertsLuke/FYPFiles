/**
 * StateContext — the full context object passed between states.
 *
 * This is the system's memory. Every state receives it, reads what it needs,
 * modifies what it's responsible for, and returns it.
 */

import {
  State,
  MisconceptionStatus,
  createSessionRecord,
} from "./models";
import type {
  Lesson,
  Granule,
  Node,
  GranuleResult,
  WeaknessLog,
  MisconceptionRecord,
  ConversationEntry,
  SessionRecord,
  TeachingComponentDecl,
} from "./models";

export interface StudentProfile {
  analogyPreferences: string[];
  chunkingPreference: number | null;
  sessionCount: number;
  overallMastery: Record<string, number>;
}

export interface StateContext {
  // --- Current position ---
  currentState: State;
  lesson: Lesson;
  currentNodeIndex: number;
  currentGranuleIndex: number;
  currentChunk: string[]; // Granule IDs in active chunk

  // --- Teaching check-in ---
  teachingClarifyAttempt: number;

  // --- Grounding ---
  groundingResponse: string;
  groundingScore: number;
  granulesToSkip: string[];
  granulesToTeach: string[];

  // --- Verification tracking ---
  granuleResults: Record<string, GranuleResult>;
  currentVerifyAttempt: number;
  currentVerifyGranuleId: string;

  // --- Weakness + misconception logs ---
  weaknessLogs: WeaknessLog[];
  misconceptions: MisconceptionRecord[];

  // --- Conversation ---
  conversationHistory: ConversationEntry[];
  lastTutorMessage: string;
  lastStudentMessage: string;

  // --- Student profile ---
  studentProfile: StudentProfile;

  // --- Session record ---
  sessionRecord: SessionRecord;

  // --- Response timing ---
  questionPosedAt: number | null;
  lastResponseTimeMs: number;

  // --- Interruption handling ---
  interruptedFromState: State | null;
  checkpoint: Record<string, unknown>;

  // --- Component system ---
  pendingComponents: TeachingComponentDecl[];
  componentHistory: string[];
  isFirstSession: boolean;

  // --- Micro-verify loop ---
  /** Concepts in current granule not yet proven during this verify loop. */
  verifyUnprovenConcepts: string[];
  /** Phase within the verify loop: "component", "text", "consolidate". */
  verifyPhase: "component" | "text" | "consolidate";
  /** Whether the last question was a component (to enforce alternation). */
  verifyLastWasComponent: boolean;
  /** Number of questions asked so far in this granule's verify loop. */
  verifyQuestionsAsked: number;
  /** Consecutive questions asked by student (resets when they answer or teaching resumes). */
  consecutiveQuestions: number;
  /** Where to go after VERIFY_FEEDBACK delivers its message. */
  verifyFeedbackNextState: State;
  /** Concepts just proven in the last answer. */
  verifyFeedbackConceptsProven: string[];
  /** Concepts just missed in the last answer. */
  verifyFeedbackConceptsMissed: string[];
  /** Whether the granule is now complete (all concepts proven or max questions). */
  verifyFeedbackGranuleComplete: boolean;

  // --- New state tracking ---
  macroVerifyNodeId: string;
  macroVerifyAttempt: number;
  proficiencyVerifyQueue: string[];
  proficiencyVerifyIndex: number;
  spacedRecallQueue: string[];
  spacedRecallIndex: number;
}

export function createFreshContext(lesson: Lesson): StateContext {
  return {
    currentState: State.GROUNDING,
    lesson,
    currentNodeIndex: 0,
    currentGranuleIndex: 0,
    currentChunk: [],

    teachingClarifyAttempt: 0,

    groundingResponse: "",
    groundingScore: 0,
    granulesToSkip: [],
    granulesToTeach: [],

    granuleResults: {},
    currentVerifyAttempt: 0,
    currentVerifyGranuleId: "",

    weaknessLogs: [],
    misconceptions: [],

    conversationHistory: [],
    lastTutorMessage: "",
    lastStudentMessage: "",

    studentProfile: {
      analogyPreferences: [],
      chunkingPreference: null,
      sessionCount: 0,
      overallMastery: {},
    },

    sessionRecord: createSessionRecord(lesson.id),
    questionPosedAt: null,
    lastResponseTimeMs: 0,

    interruptedFromState: null,
    checkpoint: {},

    pendingComponents: [],
    componentHistory: [],
    isFirstSession: true,

    verifyUnprovenConcepts: [],
    verifyPhase: "component",
    verifyLastWasComponent: false,
    verifyQuestionsAsked: 0,
    consecutiveQuestions: 0,
    verifyFeedbackNextState: State.MICRO_VERIFY_ASK,
    verifyFeedbackConceptsProven: [],
    verifyFeedbackConceptsMissed: [],
    verifyFeedbackGranuleComplete: false,

    macroVerifyNodeId: "",
    macroVerifyAttempt: 0,
    proficiencyVerifyQueue: [],
    proficiencyVerifyIndex: 0,
    spacedRecallQueue: [],
    spacedRecallIndex: 0,
  };
}

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------

export function getCurrentNode(ctx: StateContext): Node {
  return ctx.lesson.nodes[ctx.currentNodeIndex];
}

export function getCurrentGranule(ctx: StateContext): Granule {
  const node = getCurrentNode(ctx);
  return node.granules[ctx.currentGranuleIndex];
}

export function getGranuleById(
  ctx: StateContext,
  granuleId: string,
): Granule | null {
  for (const node of ctx.lesson.nodes) {
    for (const granule of node.granules) {
      if (granule.id === granuleId) return granule;
    }
  }
  return null;
}

export function addConversationEntry(
  ctx: StateContext,
  role: "tutor" | "student",
  content: string,
): void {
  ctx.conversationHistory.push({
    role,
    content,
    state: ctx.currentState,
  });
  if (role === "tutor") ctx.lastTutorMessage = content;
  else if (role === "student") ctx.lastStudentMessage = content;
}

export function getActiveMisconceptions(
  ctx: StateContext,
): MisconceptionRecord[] {
  return ctx.misconceptions.filter(
    (m) => m.status === MisconceptionStatus.ACTIVE,
  );
}

export function getWeaknessLogsForGranule(
  ctx: StateContext,
  granuleId: string,
): WeaknessLog[] {
  return ctx.weaknessLogs.filter((w) => w.granuleId === granuleId);
}

export function isNodeComplete(ctx: StateContext): boolean {
  const node = getCurrentNode(ctx);
  for (const granule of node.granules) {
    if (ctx.granulesToSkip.includes(granule.id)) continue;
    const result = ctx.granuleResults[granule.id];
    if (!result || (!result.passed && !result.deferred)) return false;
  }
  return true;
}

export function advanceToNextGranule(ctx: StateContext): boolean {
  const node = getCurrentNode(ctx);
  let nextIndex = ctx.currentGranuleIndex + 1;

  while (nextIndex < node.granules.length) {
    if (!ctx.granulesToSkip.includes(node.granules[nextIndex].id)) {
      ctx.currentGranuleIndex = nextIndex;
      return true;
    }
    nextIndex++;
  }
  return false;
}

export function advanceToNextNode(ctx: StateContext): boolean {
  const nextIndex = ctx.currentNodeIndex + 1;
  if (nextIndex < ctx.lesson.nodes.length) {
    ctx.currentNodeIndex = nextIndex;
    ctx.currentGranuleIndex = 0;
    return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Proficiency helpers
// ---------------------------------------------------------------------------

/** All concept IDs across the entire lesson. */
export function getAllConceptIds(ctx: StateContext): string[] {
  const ids: string[] = [];
  for (const node of ctx.lesson.nodes) {
    for (const granule of node.granules) {
      for (const concept of granule.concepts) {
        ids.push(concept.id);
      }
    }
  }
  return ids;
}

/** Merged proficiency record: true if proven in any granule result. */
export function getProficiencyRecord(
  ctx: StateContext,
): Record<string, boolean> {
  const record: Record<string, boolean> = {};
  for (const allId of getAllConceptIds(ctx)) {
    record[allId] = ctx.sessionRecord.conceptsProven.includes(allId);
  }
  return record;
}

/** Concept IDs not yet proven. */
export function getUnprovenConcepts(ctx: StateContext): string[] {
  const proven = new Set(ctx.sessionRecord.conceptsProven);
  return getAllConceptIds(ctx).filter((id) => !proven.has(id));
}

/** Concept IDs already proven (for spaced recall). */
export function getProvenConceptIds(ctx: StateContext): string[] {
  const proven = new Set(ctx.sessionRecord.conceptsProven);
  return getAllConceptIds(ctx).filter((id) => proven.has(id));
}
