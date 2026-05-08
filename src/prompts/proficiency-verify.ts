/**
 * Prompt builder for PROFICIENCY_VERIFY — targeted catch-up questions.
 * Used as fallback when the LLM component picker fails.
 */

import type { Concept } from "../core/models";

export function buildProficiencyVerifyPrompt(concept: Concept): string {
  return `You are asking a targeted catch-up question for a concept the student hasn't demonstrated yet.

## Concept to test
- ${concept.id}: ${concept.detail}

## Instructions
Ask ONE direct question that gives the student a fair chance to demonstrate this specific concept. Keep it short and conversational. Do not use em dashes.`;
}
