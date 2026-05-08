/**
 * Voice classifier -- determines how Arthur should respond to student input.
 *
 * Two-tier classification:
 * 1. Rules-based fast path for obvious cases (no LLM call needed).
 * 2. LLM classification for ambiguous cases (fast structured call).
 */

import type { StateContext } from "../core/context";
import { VoiceMode } from "./voice-modes";
import { callLlm } from "../core/llm-client";

const DOESNT_KNOW_PATTERNS = new Set([
  "idk", "i don't know", "i dont know", "dunno", "no idea",
  "not sure", "i'm not sure", "im not sure", "no clue",
  "i have no idea", "beats me", "pass", "i can't remember",
  "i cant remember", "don't remember", "dont remember",
]);

const HOSTILE_PATTERNS = new Set([
  "k", "k.", "whatever", "who cares", "this is stupid",
  "this is boring", "i don't care", "i dont care",
  "can i leave", "can we stop", "shut up", "this sucks",
]);

const MINIMAL_EFFORT_PATTERNS = new Set([
  "no", "nah", "nope", "meh", "sure", "fine", "ok", "okay",
  "yeah", "yep", "ye",
]);

export async function classifyInput(
  studentInput: string,
  context: StateContext,
  useLlmFallback: boolean = true,
): Promise<VoiceMode> {
  if (!studentInput || !studentInput.trim()) {
    return VoiceMode.SILENT;
  }

  const normalised = studentInput.trim().toLowerCase();
  const normalisedClean = normalised.replace(/[.!?,;:\s]+$/, "");

  if (DOESNT_KNOW_PATTERNS.has(normalisedClean)) {
    return VoiceMode.DOESNT_KNOW;
  }

  if (HOSTILE_PATTERNS.has(normalisedClean)) {
    return VoiceMode.HOSTILE;
  }

  const wordCount = normalised.split(/\s+/).length;
  if (wordCount <= 2 && MINIMAL_EFFORT_PATTERNS.has(normalisedClean)) {
    return VoiceMode.DOESNT_KNOW;
  }

  if (
    normalised.startsWith("i don't know") ||
    normalised.startsWith("i dont know") ||
    normalised.startsWith("no idea") ||
    normalised.startsWith("not sure")
  ) {
    return VoiceMode.DOESNT_KNOW;
  }

  if (studentInput.includes("?")) {
    return classifyQuestion(normalised);
  }

  if (useLlmFallback && wordCount >= 3) {
    return llmClassify(studentInput, context);
  }

  return VoiceMode.DEFAULT;
}

function classifyQuestion(normalised: string): VoiceMode {
  const personalPhrases = [
    "who are you", "what are you", "are you real", "are you a robot",
    "are you ai", "what's your name", "how old are you",
  ];
  if (personalPhrases.some((p) => normalised.includes(p))) {
    return VoiceMode.PERSONAL_QUESTION;
  }

  const offTopicPhrases = [
    "what time", "can i go", "when is lunch", "when does",
    "can we stop", "are we done", "how long",
  ];
  if (offTopicPhrases.some((p) => normalised.includes(p))) {
    return VoiceMode.OFF_TOPIC;
  }

  const clarificationPhrases = [
    "what do you mean", "can you explain", "i don't get",
    "i dont get", "what does that mean", "can you rephrase",
    "i'm confused", "im confused", "huh",
  ];
  if (clarificationPhrases.some((p) => normalised.includes(p))) {
    return VoiceMode.ASKS_CLARIFICATION;
  }

  const deeperPhrases = [
    "but what about", "but wait", "what if", "does that mean",
    "so does", "wouldn't that", "how come", "why does",
  ];
  if (deeperPhrases.some((p) => normalised.includes(p))) {
    return VoiceMode.DEEPER_THINKING;
  }

  const correctionPhrases = [
    "isn't it", "isnt it", "i thought it was", "that's wrong",
    "thats wrong", "are you sure", "that doesn't sound right",
  ];
  if (correctionPhrases.some((p) => normalised.includes(p))) {
    return VoiceMode.CORRECTS_ARTHUR;
  }

  return VoiceMode.DEEPER_THINKING;
}

/**
 * Detect whether student input contains a question, and whether it's
 * purely a question or an answer with a question attached.
 */
export function detectQuestionInAnswer(input: string): {
  hasQuestion: boolean;
  isOnlyQuestion: boolean;
} {
  const trimmed = input.trim();
  if (!trimmed.includes("?")) {
    return { hasQuestion: false, isOnlyQuestion: false };
  }

  const normalised = trimmed.toLowerCase();

  // Question phrase patterns (from classifyQuestion)
  const questionPhrases = [
    "what do you mean", "can you explain", "i don't get", "i dont get",
    "what does that mean", "can you rephrase", "i'm confused", "im confused",
    "huh", "but what about", "but wait", "what if", "does that mean",
    "so does", "wouldn't that", "how come", "why does", "who are you",
    "what are you", "what time", "can i go", "when is lunch", "can we stop",
    "are we done", "how long", "isn't it", "isnt it", "i thought it was",
    "that's wrong", "are you sure", "what is", "what are", "how do",
    "how does", "why is", "why are", "could you", "would you",
    "can you tell me", "what about", "is it true",
  ];

  const hasQuestionPhrase = questionPhrases.some((p) => normalised.includes(p));

  // If no question phrase, a trailing "?" might just be a tentative answer ("1930s?")
  if (!hasQuestionPhrase) {
    // Check if it's just "word?" or "word word?" — tentative answer, not a real question
    const parts = trimmed.split("?").filter((p) => p.trim());
    if (parts.length <= 1 && trimmed.replace("?", "").trim().split(/\s+/).length <= 3) {
      return { hasQuestion: false, isOnlyQuestion: false };
    }
  }

  // Has a question. Is there also an answer?
  // Split on "?" and check if the non-question parts have substantive content
  const segments = trimmed.split("?");
  let substantiveNonQuestionWords = 0;

  for (const segment of segments) {
    const words = segment.trim().split(/\s+/).filter((w) => w.length > 0);
    // Check if this segment is a question phrase or answer content
    const segLower = segment.trim().toLowerCase();
    const isQuestionSegment = questionPhrases.some((p) => segLower.includes(p)) ||
      segLower.startsWith("and ") || segLower.startsWith("but ") ||
      segLower.startsWith("also ");
    if (!isQuestionSegment && words.length >= 1) {
      substantiveNonQuestionWords += words.length;
    }
  }

  const isOnlyQuestion = substantiveNonQuestionWords < 2;

  return { hasQuestion: true, isOnlyQuestion };
}

async function llmClassify(
  studentInput: string,
  context: StateContext,
): Promise<VoiceMode> {
  const systemPrompt = `Classify the student's input into exactly one category. Respond with ONLY the category name, nothing else.

Categories:
- ENGAGED_CORRECT: Student gave a correct or mostly correct answer
- ENGAGED_PARTIAL: Student gave a partially correct answer (some right, some missing)
- ENGAGED_WRONG: Student gave a confidently wrong answer
- VAGUE_NOT_WRONG: Student gave a vague answer that isn't technically wrong but lacks precision
- DOESNT_KNOW: Student is saying they don't know or can't remember
- OFF_TOPIC: Student is talking about something unrelated to the lesson
- HOSTILE: Student is hostile, rude, or actively refusing to engage
- DEEPER_THINKING: Student is asking a follow-up question showing genuine curiosity
- UNPROMPTED_CONNECTION: Student is connecting concepts together without being prompted
- CORRECTS_ARTHUR: Student is saying the tutor got something wrong
- ASKS_CLARIFICATION: Student is asking for something to be explained again
- BEYOND_SCOPE: Student is asking about something related but not in the current lesson
- PERSONAL_QUESTION: Student is asking the tutor a personal question
- DEFAULT: None of the above clearly apply

Respond with ONLY the category name.`;

  const userMessage = `Current lesson state: ${context.currentState}\nStudent said: "${studentInput}"`;

  const modeMap: Record<string, VoiceMode> = {
    ENGAGED_CORRECT: VoiceMode.ENGAGED_CORRECT,
    ENGAGED_PARTIAL: VoiceMode.ENGAGED_PARTIAL,
    ENGAGED_WRONG: VoiceMode.ENGAGED_WRONG,
    VAGUE_NOT_WRONG: VoiceMode.VAGUE_NOT_WRONG,
    DOESNT_KNOW: VoiceMode.DOESNT_KNOW,
    OFF_TOPIC: VoiceMode.OFF_TOPIC,
    HOSTILE: VoiceMode.HOSTILE,
    DEEPER_THINKING: VoiceMode.DEEPER_THINKING,
    UNPROMPTED_CONNECTION: VoiceMode.UNPROMPTED_CONNECTION,
    CORRECTS_ARTHUR: VoiceMode.CORRECTS_ARTHUR,
    ASKS_CLARIFICATION: VoiceMode.ASKS_CLARIFICATION,
    BEYOND_SCOPE: VoiceMode.BEYOND_SCOPE,
    PERSONAL_QUESTION: VoiceMode.PERSONAL_QUESTION,
    DEFAULT: VoiceMode.DEFAULT,
  };

  try {
    const resultText = await callLlm(systemPrompt, userMessage, {
      maxTokens: 50,
      temperature: 0.0,
    });
    const key = resultText.trim().toUpperCase();
    return modeMap[key] ?? VoiceMode.DEFAULT;
  } catch (e) {
    console.warn("LLM classification failed, falling back to DEFAULT:", e);
    return VoiceMode.DEFAULT;
  }
}
