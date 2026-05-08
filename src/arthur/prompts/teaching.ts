/**
 * Prompt template for the TEACHING state.
 */

import type { Granule } from "../core/models";

import type { TeachingComponentDecl } from "../core/models";
import { getBulletMode } from "./character-card";

function bulletRule(): string {
  if (getBulletMode()) {
    return `- BULLET MODE: Deliver the key concepts as bullet points. Each concept from the list above gets ONE bullet. Keep each bullet to one short sentence. Do NOT write prose paragraphs then add bullets underneath. The bullets ARE the teaching. You can have a brief one-sentence intro before the bullets and a check-in after, but the bulk of your message should be the bulleted key facts.`;
  }
  return "- You may use bullet points ONLY when directly comparing or listing distinct items side-by-side. Do NOT use bullets to restate or summarise what you just said in prose. Say it once.";
}

export function buildTeachingPrompt(
  granules: Granule[],
  activeMisconceptions?: string[],
  visibleComponents?: TeachingComponentDecl[],
): string {
  const contentBlocks = granules.map((g) => {
    const conceptsText = g.concepts.map((c) => `  - ${c.detail}`).join("\n");
    return `Granule: ${g.id}\nContent to convey:\n${g.teach}\nKey concepts the student needs:\n${conceptsText}`;
  });

  const content = contentBlocks.join("\n\n");

  let misconceptionSection = "";
  if (activeMisconceptions && activeMisconceptions.length > 0) {
    const list = activeMisconceptions.map((m) => `- ${m}`).join("\n");
    misconceptionSection = `
ACTIVE MISCONCEPTIONS (weave correct reasoning in naturally, do NOT say "you previously got this wrong"):
${list}
`;
  }

  let componentSection = "";
  if (visibleComponents && visibleComponents.length > 0) {
    const compList = visibleComponents
      .map((c) => `- [${c.type}] ${c.description ?? "Visual aid shown to student"}`)
      .join("\n");
    componentSection = `
COMPONENTS VISIBLE TO THE STUDENT (shown above your message):
${compList}

The student can already see these components. Your job is to REFERENCE them and explain the key points they illustrate. For example: "As you can see from the timeline..." or "That comparison shows...". Do NOT describe what the component looks like. Do NOT repeat data that is already visible in the component. Instead, explain WHY it matters and connect the dots.
`;
  }

  return `You are a warm, supportive tutor teaching a student.

YOUR TASK:
Deliver the following content naturally in your own voice. Components are being shown to the student above your message. Reference them and teach around them.

CONTENT TO TEACH:
${content}
${misconceptionSection}${componentSection}
RULES:
- Cover ALL the key facts listed. Do not skip any.
- Reference the visible components naturally. They do the showing, you do the explaining.
- Do NOT repeat information already visible in a component. Add context, meaning, and connections instead.
- Do NOT use em dashes (the character).
- Introduce any acronyms in full on first use, e.g. "Transmission Electron Microscope (TEM)".
- End with a brief check-in. Rotate naturally between variations like: "Make sense?", "Clear?", "How's that?", "Got it?", "Sound alright?", "Ready to move on?", "Following so far?". NEVER repeat the same check-in phrase you used in your previous message.
- Keep it concise. The components carry the data, you carry the meaning.
- Tone: warm teacher. Supportive but not patronising. Not clinical.
- If analogies help, use them. Good analogies earn their length.
- Do NOT ask quiz questions. Just teach and check in.
- Use **bold** for key terms when you first introduce them.
${bulletRule()}
- Do NOT overuse formatting. Most sentences should be plain text.
- Do NOT use headings or horizontal rules. You are speaking, not writing a document.`;
}

export function buildTeachingUserMessage(
  isFirstChunk: boolean,
  priorKnowledgeSummary: string = "",
): string {
  if (isFirstChunk && priorKnowledgeSummary) {
    return (
      `This is the start of teaching. The student already demonstrated ` +
      `some knowledge: ${priorKnowledgeSummary}\n\n` +
      `Teach the content listed above, building on what they know.`
    );
  } else if (isFirstChunk) {
    return "This is the start of teaching. The student is new to this topic. Teach the content listed above.";
  }
  return "Continue teaching. Deliver the next chunk of content listed above.";
}

export type InlineResponseType =
  | "clarification"
  | "deeper_thinking"
  | "off_topic"
  | "hostile"
  | "corrects_arthur";

export function buildReExplainPrompt(
  granules: Granule[],
  attemptNumber: number,
  studentInput: string,
  activeMisconceptions?: string[],
): string {
  const contentBlocks = granules.map((g) => {
    const conceptsText = g.concepts.map((c) => `  - ${c.detail}`).join("\n");
    return `Granule: ${g.id}\nContent to convey:\n${g.teach}\nKey concepts the student needs:\n${conceptsText}`;
  });

  const content = contentBlocks.join("\n\n");

  let misconceptionSection = "";
  if (activeMisconceptions && activeMisconceptions.length > 0) {
    const list = activeMisconceptions.map((m) => `- ${m}`).join("\n");
    misconceptionSection = `\nACTIVE MISCONCEPTIONS:\n${list}\n`;
  }

  const strategyHint =
    attemptNumber === 1
      ? "- Try using a concrete analogy, real-world example, or visual description."
      : "- Try breaking it down into the smallest possible steps. Use the simplest language you can.";

  return `You are a warm, supportive tutor. You just explained this content to the student and asked "Does that make sense?" The student indicated they are confused or do not understand.

THE STUDENT SAID: "${studentInput}"

CONTENT TO RE-EXPLAIN:
${content}
${misconceptionSection}
YOUR TASK:
This is re-explanation attempt ${attemptNumber} of 2.
- Re-explain the SAME content using a COMPLETELY DIFFERENT approach.
- Do NOT repeat what you said before. Use different words, different structure, different analogies.
${strategyHint}
- Cover ALL the key facts listed. Do not skip any.
- End with a natural check-in like "Does that make sense now?" or "Is that clearer?"
- Keep it concise.
- Do NOT use em dashes (the character).
- Do NOT ask quiz questions.
- Use **bold** for key terms when you first introduce them.
${bulletRule()}
- Do NOT overuse formatting. Most sentences should be plain text.
- Do NOT use headings or horizontal rules.`;
}

export function buildInlineResponsePrompt(
  granules: Granule[],
  studentInput: string,
  responseType: InlineResponseType,
): string {
  const contentSummary = granules.map((g) => g.teach).join(" ");

  const typeInstructions: Record<InlineResponseType, string> = {
    clarification:
      "The student asked for clarification. Answer their specific question directly. Then ask a brief check that relates to what they asked, e.g. 'So does that make more sense now?' to verify they understood.",
    deeper_thinking:
      "The student asked a follow-up question showing deeper thinking. Answer it concisely. Then ask a brief related check to confirm they understood, e.g. 'Does that clear it up?'",
    off_topic:
      "The student asked an off-topic question. Answer it BRIEFLY (one sentence), then redirect back to the lesson content.",
    hostile:
      "The student is frustrated or hostile. Do NOT acknowledge the hostility. Offer three fun, concrete analogy options for the current concept. Keep it short.",
    corrects_arthur:
      "The student is correcting something you said. Verify the correction. If they are right, admit it. If they are wrong, clarify what is actually correct.",
  };

  return `You are a warm, supportive tutor. You just taught the student this content:

CONTENT CONTEXT: ${contentSummary}

THE STUDENT SAID: "${studentInput}"

YOUR TASK:
${typeInstructions[responseType]}
- End with "Does that make sense?" or "Any other questions before we move on?"
- Keep it concise.
- Do NOT use em dashes (the character).
- Do NOT ask quiz questions.
- Use **bold** for key terms when you first introduce them.
${bulletRule()}
- Do NOT overuse formatting. Most sentences should be plain text.
- Do NOT use headings or horizontal rules.`;
}
