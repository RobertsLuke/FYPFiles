/**
 * Verification Component Picker — asks the LLM to choose and populate
 * a verification component for a given concept.
 *
 * The LLM receives:
 *   1. The concept(s) to test
 *   2. Available component types with descriptions and prop schemas
 *   3. Student context (what they've seen recently)
 *
 * It returns structured JSON with { type, props } that we render directly.
 */

import { callLlmStructured } from "./llm-client";
import type { Concept } from "./models";
import type { TeachingComponentDecl } from "./models";

/**
 * Descriptions of each verification-capable component type.
 * The LLM uses these to decide which format best fits the concept.
 */
const VERIFICATION_COMPONENT_TYPES = `
## Available verification component types

### quiz
Multiple choice question. Student clicks one option.
Props: { question: string, options: Array<{ label: string, correct: boolean }>, explanation?: string }
Best for: factual recall, definitions, choosing between specific values.
Rules: exactly one option must have correct: true. Provide 3-4 options. Include one plausible distractor.

### fill-blank
Sentence with a blank to fill. Student types the answer.
Props: { sentence: string, correctAnswer: string, hint?: string }
Best for: specific values, dates, names, completing definitions.
Rules:
- Use "___" for the blank in the sentence.
- The sentence MUST read as grammatically correct English when the blank is filled with the correctAnswer. Test this before returning.
- correctAnswer should be the simplest, shortest correct form (e.g. "1930s" not "the nineteen thirties").
- BAD: "Light microscopes were developed in the mid-___ century" (filling in "1600s" gives "mid-1600s century" which is wrong).
- GOOD: "Light microscopes were developed in the ___" with correctAnswer "mid-1600s".
- GOOD: "Electron microscopes were developed in the ___" with correctAnswer "1930s".

### drag-match
Match items on the left to items on the right. Student drags or clicks to pair them.
Props: { pairs: Array<{ left: string, right: string }> }
Best for: matching properties to categories, pairing terms with definitions, sorting attributes.
Rules:
- Provide 2-4 pairs. Left items are what the student drags. Right items are the targets.
- The right-side targets MUST be different from each other. If all items map to the same target, the question is pointless and tests nothing.
- BAD: "Cheap → Light microscope", "Portable → Light microscope" (all same target, no challenge).
- GOOD: "Fires electrons through → TEM", "Bounces electrons off surface → SEM" (different targets, tests real distinctions).
- GOOD: "Cheap, portable → Light microscope", "Expensive, kills specimen → Electron microscope" (contrasting categories).
- Only use drag-match when the concept naturally involves distinguishing between 2+ different things.

### code-exercise
Interactive code editor. Student writes, completes, or fixes code.
Props: { prompt: string, starterCode?: string, mode?: "write"|"complete"|"fix", hint?: string }
Best for: programming concepts where the student needs to demonstrate they can write or understand code.
Rules:
- mode "write": student writes code from scratch. Leave starterCode empty.
- mode "complete": provide starter code with missing parts marked as comments like "# YOUR CODE HERE". Student fills in.
- mode "fix": provide broken code. Student finds and fixes the bug.
- prompt should clearly describe what the code should do.
- Only use for programming/coding lessons. Do NOT use for non-coding subjects.
`;

export interface VerificationComponentResult {
  type: string;
  props: Record<string, unknown>;
}

/**
 * Ask the LLM to pick a verification component type and generate its content
 * for the given concept(s).
 */
export async function pickVerificationComponent(
  concepts: Concept[],
  recentTypes: string[],
  lessonTitle?: string,
  granuleTeachContent?: string,
  lessonType?: "general" | "coding",
): Promise<VerificationComponentResult | null> {
  const conceptList = concepts
    .map((c) => `- ${c.id}: ${c.detail}`)
    .join("\n");

  const recentNote =
    recentTypes.length > 0
      ? `\nRecently used types (avoid repeating if possible): ${recentTypes.join(", ")}`
      : "";

  const contextNote = lessonTitle
    ? `\n## Lesson Context\nThis is part of the lesson "${lessonTitle}". All questions MUST be about this specific subject matter. Do NOT create generic or off-topic questions.\n`
    : "";

  const teachNote = granuleTeachContent
    ? `\n## What was taught\n${granuleTeachContent}\n`
    : "";

  const codingConstraint = lessonType === "coding"
    ? `\n## CODING LESSON CONSTRAINT
This is a coding lesson. You MUST use the "code-exercise" type. Do NOT use quiz, fill-blank, or drag-match.
The student should be writing actual code to demonstrate understanding, not clicking multiple choice answers.
Vary between mode "write" (blank editor), "complete" (fill in gaps), and "fix" (debug broken code).`
    : "";

  const systemPrompt = `You are generating a verification question for a tutoring system.
You must test the student's understanding of the concept(s) below using ONE interactive component.
${contextNote}${teachNote}${codingConstraint}
## Concepts to verify
${conceptList}
${VERIFICATION_COMPONENT_TYPES}
${recentNote}

## Rules
- Pick the component type that best fits these specific concepts.
- Generate real, accurate content based on the concept details provided.
- For quiz: make distractors plausible but clearly wrong to someone who knows the material.
- For quiz: NEVER use negative phrasing like "Which is NOT..." or "Which of the following is NOT...". Always ask directly and positively.
- For fill-blank: the sentence should read naturally with the blank filled in.
- For drag-match: only use when there are 2+ things to pair.
- Do NOT test anything beyond what the concepts state.
- Return valid JSON only.`;

  const availableTypes = lessonType === "coding"
    ? "code-exercise"
    : "quiz|fill-blank|drag-match|code-exercise";

  const userMessage = `Choose a verification component type and generate its props for the concept(s) above. Return JSON in this exact format:
{ "type": "<${availableTypes}>", "props": { ... } }`;

  try {
    const result = await callLlmStructured(systemPrompt, userMessage, {
      temperature: 0.6,
      maxTokens: 500,
    });

    const type = result.type as string;
    const props = result.props as Record<string, unknown>;

    if (!type || !props || !["quiz", "fill-blank", "drag-match", "code-exercise"].includes(type)) {
      console.warn("LLM returned invalid verification component:", result);
      return null;
    }

    // Shuffle quiz options so correct answer isn't always first
    if (type === "quiz" && Array.isArray(props.options)) {
      const options = props.options as Array<{ label: string; correct: boolean }>;
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
    }

    return { type, props };
  } catch (err) {
    console.error("Failed to pick verification component:", err);
    return null;
  }
}

/**
 * Convert a VerificationComponentResult into a TeachingComponentDecl
 * for rendering in the chat.
 */
export function toComponentDecl(
  result: VerificationComponentResult,
): TeachingComponentDecl {
  return {
    type: result.type,
    props: result.props,
  };
}
