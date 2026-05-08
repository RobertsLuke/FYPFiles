/**
 * Prompt for QUESTION_ANSWERING state — answering student questions mid-lesson.
 */

export function buildQuestionAnswerPrompt(
  question: string,
  contentContext: string,
  isOffTopic: boolean,
  isLastAllowed: boolean,
): string {
  if (isOffTopic) {
    return `The student asked an off-topic or inappropriate question during the lesson. Give a brief, playful response that sets a boundary without being harsh, then redirect back to the lesson.

STUDENT'S QUESTION: "${question}"

RULES:
- One sentence max for the redirect.
- Be playful, not stern. Show personality.
- Then say something like "Now, back to..." or "Anyway..." to get back on track.
- Do not use em dashes.`;
  }

  if (isLastAllowed) {
    return `The student has been asking several questions. Answer this last one, then we need to get back to the lesson.

STUDENT'S QUESTION: "${question}"

CONTEXT (what you were teaching/asking about):
${contentContext}

RULES:
- Answer directly and concisely. 2-3 sentences max.
- After answering, casually acknowledge their curiosity (keep it genuine, not theatrical).
- Then say we need to get back on track with the lesson. Something natural like "Good questions though. Let's get back to it." or "Love the curiosity. Right, back to where we were."
- Do NOT ask "any other questions?" or "does that make sense?" — we're wrapping up questions now.
- Do not use em dashes.
- Do NOT use phrases like "Great question!" or "I love that you're asking questions!" — keep it casual.`;
  }

  return `The student asked a question during the lesson. Answer it directly using what you know from the lesson content.

STUDENT'S QUESTION: "${question}"

CONTEXT (what you were teaching/asking about):
${contentContext}

RULES:
- Answer directly and concisely. 2-3 sentences max.
- Use the lesson content to ensure accuracy.
- End with a brief check like "Make sense?" or "Clear?"
- Do not use em dashes.
- If the question is about something you haven't taught yet, say so honestly: "We'll get to that shortly" rather than teaching it now.`;
}
