/**
 * Prompt assembler -- combines voice layers + lesson thread into a single system prompt.
 *
 * Layer 1: Character card (universal rules)
 * Layer 2: Voice mode fragment (scenario-specific)
 * Layer 3: Lesson thread (what's been taught, what's current, what's upcoming)
 * Layer 4: State prompt (pedagogical)
 */

import { getCharacterCard } from "./character-card";
import { VoiceMode, getVoiceFragment } from "../voice/voice-modes";
import type { StateContext } from "../core/context";
import { buildLessonThread } from "../core/lesson-thread";

/**
 * Assemble a full system prompt from layers.
 * If a StateContext is provided, the lesson thread is automatically included.
 */
export function assemblePrompt(
  statePrompt: string,
  voiceMode: VoiceMode = VoiceMode.DEFAULT,
  context?: StateContext,
): string {
  const characterCard = getCharacterCard();
  const voiceFragment = getVoiceFragment(voiceMode);

  let prompt = `${characterCard}

---

${voiceFragment}

---`;

  if (context) {
    const lessonThread = buildLessonThread(context);
    prompt += `

${lessonThread}

---`;
  }

  prompt += `

${statePrompt}`;

  return prompt;
}
