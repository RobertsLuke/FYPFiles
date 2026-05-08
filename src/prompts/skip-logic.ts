/**
 * Prompt template for the SKIP_LOGIC state.
 */

import type { Lesson } from "../core/models";
import { getGroundingContext } from "../core/lesson-loader";

export function buildSkipLogicPrompt(lesson: Lesson): string {
  const groundingContext = getGroundingContext(lesson);

  return `You are evaluating a student's prior knowledge of a lesson topic.

Below is the full lesson structure with every granule and concept. The student was asked an open-ended question about what they already know. Your job is to assess which concepts the student has clearly demonstrated knowledge of.

LESSON STRUCTURE:
${groundingContext}

RULES:
- For each granule, list which concept IDs the student demonstrated.
- Only count a concept as demonstrated if the student clearly showed knowledge of it. Vague or tangential mentions do not count.
- Be generous with phrasing (they don't need exact wording) but strict on substance (they must convey the actual fact).
- A partially known granule is one where the student demonstrated some concepts but not all.

Respond ONLY with this JSON structure, no other text:
{
    "granule_assessments": {
        "<granule_id>": {
            "marks_demonstrated": ["<concept_id>", ...],
            "marks_not_demonstrated": ["<concept_id>", ...],
            "reasoning": "Brief explanation"
        }
    },
    "total_points_demonstrated": <number>
}`;
}

export function buildSkipLogicUserMessage(groundingResponse: string): string {
  return `The student's response to the grounding question was:

"${groundingResponse}"

Evaluate this response against every granule and concept in the lesson.`;
}
