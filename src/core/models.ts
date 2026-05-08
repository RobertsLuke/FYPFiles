/**
 * Data models for the tutoring state machine.
 *
 * Structured representations of lesson data, student performance,
 * weakness tracking, and misconception lifecycle.
 */

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

export const State = {
  GROUNDING: "grounding",
  SKIP_LOGIC: "skip_logic",
  TEACHING: "teaching",
  MICRO_VERIFY_ASK: "micro_verify_ask",
  MICRO_VERIFY_EVALUATE: "micro_verify_evaluate",
  MACRO_VERIFY: "macro_verify",
  PROFICIENCY_CHECKPOINT: "proficiency_checkpoint",
  PROFICIENCY_VERIFY: "proficiency_verify",
  SPACED_RECALL: "spaced_recall",
  VERIFY_FEEDBACK: "verify_feedback",
  BRIDGE: "bridge",
  FINAL_VERIFICATION: "final_verification",
  CONSOLIDATION: "consolidation",
  METRICS: "metrics",
  QUESTION_ANSWERING: "question_answering",
  BACK_ON_TRACK: "back_on_track",
  CLARIFY: "clarify",
  RE_TEACH: "re_teach",
  HELP_ME_HELP_YOU: "help_me_help_you",
  SESSION_RESUMING: "session_resuming",
} as const;

export type State = (typeof State)[keyof typeof State];

// ---------------------------------------------------------------------------
// Language signal (behavioural classification of student responses)
// ---------------------------------------------------------------------------

export const LanguageSignal = {
  TENTATIVE: "tentative",
  CONFIDENT: "confident",
  CONFUSED: "confused",
  NEUTRAL: "neutral",
} as const;

export type LanguageSignal =
  (typeof LanguageSignal)[keyof typeof LanguageSignal];

// ---------------------------------------------------------------------------
// Failure types
// ---------------------------------------------------------------------------

export const FailureType = {
  RECALL: "recall",
  CONFUSION: "confusion",
  COMPREHENSION: "comprehension",
} as const;

export type FailureType = (typeof FailureType)[keyof typeof FailureType];

// ---------------------------------------------------------------------------
// Misconception lifecycle
// ---------------------------------------------------------------------------

export const MisconceptionStatus = {
  NOTED: "noted",
  ACTIVE: "active",
  RESOLVED: "resolved",
} as const;

export type MisconceptionStatus =
  (typeof MisconceptionStatus)[keyof typeof MisconceptionStatus];

// ---------------------------------------------------------------------------
// Lesson data models (mirrors YAML structure)
// ---------------------------------------------------------------------------

export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  definition: string;
}

export interface Concept {
  id: string;
  detail: string;
}

/** A pre-authored teaching component attached to a granule. */
export interface TeachingComponentDecl {
  type: string;
  props: Record<string, unknown>;
  /** LLM-facing description of what this component shows and when to reference it. */
  description?: string;
}

export interface Granule {
  id: string;
  order: number;
  points: number;
  concepts: Concept[];
  teach: string;
  verifyQuestion: string;
  verifyAccept: string[];
  verifyPassThreshold?: number;
  /** Pre-authored teaching components shown alongside Arthur's explanation. */
  teachingComponents?: TeachingComponentDecl[];
}

export function granulePassThreshold(g: Granule): number {
  return g.verifyPassThreshold ?? g.points;
}

export interface Node {
  id: string;
  title: string;
  order: number;
  granules: Granule[];
}

export function nodeTotalPoints(node: Node): number {
  return node.granules.reduce((sum, g) => sum + g.points, 0);
}

export interface Lesson {
  id: string;
  title: string;
  totalPoints: number;
  groundingThreshold: number;
  /** "coding" lessons force code-exercise for verification. Default: "general" */
  lessonType?: "general" | "coding";
  nodes: Node[];
  glossary?: GlossaryEntry[];
}

// ---------------------------------------------------------------------------
// Student performance tracking
// ---------------------------------------------------------------------------

export interface ConceptResult {
  conceptId: string;
  achieved: boolean;
  notes: string;
}

export interface AttemptRecord {
  attemptNumber: number;
  conceptsAchieved: string[];
  conceptsMissed: string[];
  studentResponse: string;
  evaluationNotes: string;
  timestamp: string;
  responseTimeMs: number;
  languageSignal: LanguageSignal;
}

export interface GranuleResult {
  granuleId: string;
  attempts: AttemptRecord[];
  failureType: FailureType | null;
  deferred: boolean;
  passed: boolean;
}

export function createGranuleResult(granuleId: string): GranuleResult {
  return {
    granuleId,
    attempts: [],
    failureType: null,
    deferred: false,
    passed: false,
  };
}

// ---------------------------------------------------------------------------
// Weakness logging (feeds CONSOLIDATION)
// ---------------------------------------------------------------------------

export interface WeaknessLog {
  granuleId: string;
  category: number; // 1 = recall/confusion, 2 = comprehension
  gotRight: string[];
  missed: string[];
  nature: string;
  strategiesTried: string[];
  patternLinks: string[];
}

// ---------------------------------------------------------------------------
// Misconception tracking
// ---------------------------------------------------------------------------

export interface MisconceptionOccurrence {
  granuleId: string;
  studentResponse: string;
  description: string;
  timestamp: string;
}

export interface ResolutionRecord {
  granuleId: string;
  context: string;
  timestamp: string;
}

export interface MisconceptionRecord {
  id: string;
  description: string;
  relatedGranuleId: string;
  status: MisconceptionStatus;
  occurrences: MisconceptionOccurrence[];
  resolutions: ResolutionRecord[];
}

export function createMisconceptionRecord(
  id: string,
  description: string,
  relatedGranuleId: string,
): MisconceptionRecord {
  return {
    id,
    description,
    relatedGranuleId,
    status: MisconceptionStatus.NOTED,
    occurrences: [],
    resolutions: [],
  };
}

export function recordOccurrence(
  record: MisconceptionRecord,
  occurrence: MisconceptionOccurrence,
): void {
  record.occurrences.push(occurrence);
  if (
    record.occurrences.length >= 2 &&
    record.status === MisconceptionStatus.NOTED
  ) {
    record.status = MisconceptionStatus.ACTIVE;
  }
}

export function recordResolution(
  record: MisconceptionRecord,
  granuleId: string,
  context: string,
  timestamp: string = "",
): void {
  record.resolutions.push({ granuleId, context, timestamp });
  const uniqueContexts = new Set(record.resolutions.map((r) => r.granuleId));
  if (uniqueContexts.size >= 2) {
    record.status = MisconceptionStatus.RESOLVED;
  }
}

export function resurfaceMisconception(
  record: MisconceptionRecord,
  occurrence: MisconceptionOccurrence,
): void {
  record.occurrences.push(occurrence);
  if (record.status === MisconceptionStatus.RESOLVED) {
    record.status = MisconceptionStatus.ACTIVE;
  }
}

// ---------------------------------------------------------------------------
// Conversation entry
// ---------------------------------------------------------------------------

export interface ConversationEntry {
  role: "tutor" | "student";
  content: string;
  state: string;
}

// ---------------------------------------------------------------------------
// Session record (persistence unit for a single tutoring session)
// ---------------------------------------------------------------------------

export interface ConceptEvent {
  conceptId: string;
  granuleId: string;
  earnedAt: string;
  attemptNumber: number; // 0 = demonstrated in grounding
}

export interface SessionRecord {
  sessionId: string;
  lessonId: string;
  startedAt: string;
  endedAt: string | null;
  conceptsProven: string[];
  conceptTimeline: ConceptEvent[];
  totalAttempts: number;
  totalResponseTimeMs: number;
  averageResponseTimeMs: number;
  lastNodeIndex: number;
  lastGranuleIndex: number;
  lastState: State;
  languageSignalCounts: Record<LanguageSignal, number>;
}

export function createSessionRecord(lessonId: string): SessionRecord {
  return {
    sessionId: `session-${Date.now()}`,
    lessonId,
    startedAt: new Date().toISOString(),
    endedAt: null,
    conceptsProven: [],
    conceptTimeline: [],
    totalAttempts: 0,
    totalResponseTimeMs: 0,
    averageResponseTimeMs: 0,
    lastNodeIndex: 0,
    lastGranuleIndex: 0,
    lastState: State.GROUNDING,
    languageSignalCounts: {
      [LanguageSignal.TENTATIVE]: 0,
      [LanguageSignal.CONFIDENT]: 0,
      [LanguageSignal.CONFUSED]: 0,
      [LanguageSignal.NEUTRAL]: 0,
    },
  };
}
