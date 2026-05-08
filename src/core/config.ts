/**
 * Central configuration for the tutoring state machine.
 */

// --- LLM Settings ---
export const DEFAULT_MODEL = "gpt-4.1-mini";

// Default temperatures per use case
export const TEACHING_TEMPERATURE = 0.4;
export const EVALUATION_TEMPERATURE = 0.1;
export const STRUCTURED_TEMPERATURE = 0.1;

// Token limits
export const TEACHING_MAX_TOKENS = 600;
export const EVALUATION_MAX_TOKENS = 800;
export const STRUCTURED_MAX_TOKENS = 500;

// --- Chunking Defaults ---
export const DEFAULT_CHUNK_TARGET_POINTS = 3;
export const CHUNK_MIN_POINTS = 2;
export const CHUNK_MAX_POINTS = 5;

// --- Teaching Check-in ---
export const TEACHING_MAX_CLARIFY_ATTEMPTS = 2;

// --- Verification Limits ---
export const MICRO_VERIFY_MAX_ATTEMPTS = 2;
export const MACRO_VERIFY_MAX_ATTEMPTS = 2;
export const QUESTION_ANSWERING_MAX_ATTEMPTS = 3;
export const HELP_ME_HELP_YOU_MAX_ROUNDS = 5;

// --- Grounding ---
export const DEFAULT_GROUNDING_THRESHOLD = 0.80;

// --- Question Answering ---
export const MAX_CONSECUTIVE_QUESTIONS = 3;

// --- Spaced Recall ---
export const SPACED_RECALL_TRIGGER_CHANCE = 0.30;
export const SPACED_RECALL_MAX_QUESTIONS = 3;
export const PROFICIENCY_VERIFY_MAX_QUESTIONS = 3;
