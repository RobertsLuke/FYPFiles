/**
 * Prompt builder for MACRO_VERIFY — cross-node written verification.
 *
 * Only covers concepts from granules the student has actually been taught,
 * not the entire node.
 */

import type { Node, Concept } from "../core/models";

export function buildMacroVerifyPrompt(
  node: Node,
  taughtConcepts: Concept[],
): string {
  const conceptList = taughtConcepts
    .map((c) => `- ${c.id}: ${c.detail}`)
    .join("\n");

  return `You are asking a macro verification question for the node "${node.title}".

## Concepts the student has been taught (only ask about these)
${conceptList}

## Instructions
Ask ONE short-answer question that requires the student to synthesise across these concepts. The question should naturally require demonstrating understanding of several concepts in a single response.

Keep the question conversational and direct. Do not list what you want them to cover. Do not ask about anything not in the list above. Do not use em dashes.`;
}

export function buildMacroVerifyEvalPrompt(
  node: Node,
  taughtConcepts: Concept[],
): string {
  const conceptList = taughtConcepts
    .map((c) => `- ${c.id}: ${c.detail}`)
    .join("\n");

  return `You are evaluating a student's macro verification answer for "${node.title}".

## Concepts to check for (only these — nothing else)
${conceptList}

## Instructions
Evaluate which concepts the student demonstrated understanding of.
Return JSON:
{
  "concepts_demonstrated": ["concept-id-1", "concept-id-2"],
  "concepts_missing": ["concept-id-3"],
  "passed": true/false,
  "evaluation_notes": "brief note"
}

A concept is demonstrated if the student shows understanding of it, even if not using exact terminology. Be generous but accurate.`;
}
