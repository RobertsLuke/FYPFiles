/**
 * Prompt builder for SPACED_RECALL — within-lesson spaced retrieval.
 * Used as fallback when the LLM component picker fails.
 */

import type { Concept } from "../core/models";

export function buildSpacedRecallPrompt(concept: Concept): string {
  return `You are asking a friendly recall question to reinforce a concept the student has already demonstrated.

## Concept to reinforce
- ${concept.id}: ${concept.detail}

## Instructions
Ask ONE quick recall question about this concept. Frame it warmly, like "Let's keep this fresh" or "Quick one for you". This is reinforcement, not testing. Keep it light and conversational. Do not use em dashes.`;
}
