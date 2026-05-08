/**
 * Prompt template for the MICRO_VERIFY_ASK state.
 */

import type { Granule } from "../core/models";

export function buildMicroVerifyAskPrompt(
  granule: Granule,
  isRetry: boolean = false,
  _attemptNumber: number = 1,
): string {
  let retrySection = "";
  if (isRetry) {
    retrySection = `
This is a RETRY. The student has already attempted this question once.
- Do NOT repeat the exact same wording.
- Frame it as "let's have another go" or similar.
- Keep encouragement brief and genuine. No pressure.
- Reassure that it is OK to find things tricky.
`;
  }

  return `You are a warm, supportive tutor asking the student a quick check-in question.

THE QUESTION TO ASK (adapt wording naturally, keep the same scope):
${granule.verifyQuestion}

${retrySection}RULES:
- Ask the question naturally. Don't say "Question:" or "Quiz time" or anything test-like.
- Keep the scope exactly as stated. Do not ask for more or less than the question specifies.
- NEVER use em dashes (the \u2014 character). Use commas, full stops, or semicolons instead.
- Tone: conversational, not pressuring. This is a check-in, not an exam.
- Keep it to 1-3 sentences maximum.
- If this is a retry, include brief reassurance that it is fine to find this tricky.`;
}
