/**
 * Prompt template for the MICRO_VERIFY_EVALUATE state.
 */

import { granulePassThreshold } from "../core/models";
import type { Granule } from "../core/models";

export function buildMicroVerifyEvalPrompt(granule: Granule): string {
  const conceptCriteria = granule.concepts.map((concept, i) => {
    const accept = granule.verifyAccept[i] ?? "";
    return `  Concept "${concept.id}": ${concept.detail}\n  Accept if: ${accept}`;
  });

  const criteriaText = conceptCriteria.join("\n\n");
  const threshold = granulePassThreshold(granule);

  let thresholdNote = "";
  if (
    granule.verifyPassThreshold !== undefined &&
    granule.verifyPassThreshold < granule.points
  ) {
    thresholdNote = `\nNOTE: This question only requires ${threshold} concepts to pass (not all ${granule.points}). The question deliberately asks for fewer.`;
  }

  return `You are evaluating a student's response to a verification question.

THE QUESTION WAS:
${granule.verifyQuestion}

CONCEPTS TO EVALUATE AGAINST:
${criteriaText}
${thresholdNote}
PASS THRESHOLD: ${threshold} of ${granule.points} concepts needed to pass.

RULES:
- Be generous with phrasing. The student does not need exact wording.
- Be strict on substance. The core fact must be conveyed.
- If the student's answer is vague but could be interpreted as correct, give them the benefit of the doubt.
- Check for CONFUSION: if the student assigned facts to the wrong items (e.g., said TEM does what SEM does), flag this as failure_type "confusion".
- Check for potential MISCONCEPTIONS: flawed reasoning patterns beyond simple recall failure.

Respond ONLY with this JSON structure:
{
    "marks_achieved": ["<concept_id>", ...],
    "marks_missed": ["<concept_id>", ...],
    "passed": true/false,
    "failure_type": null or "recall" or "confusion" or "comprehension",
    "misconception_detected": null or "brief description of flawed reasoning",
    "evaluation_notes": "Brief explanation of your assessment"
}`;
}

export function buildMicroVerifyEvalUserMessage(
  studentResponse: string,
  attemptNumber: number,
): string {
  return (
    `Attempt ${attemptNumber}.\n\n` +
    `The student said: "${studentResponse}"\n\n` +
    `Evaluate this response against the concepts and criteria above.`
  );
}

export function buildFeedbackPrompt(
  granule: Granule,
  conceptsAchieved: string[],
  conceptsMissed: string[],
  failureType: string | null,
  _attemptNumber: number,
  isFinalAttempt: boolean,
  studentResponse: string,
): string {
  const achievedDetails: string[] = [];
  const missedDetails: string[] = [];

  for (const concept of granule.concepts) {
    if (conceptsAchieved.includes(concept.id)) {
      achievedDetails.push(concept.detail);
    } else if (conceptsMissed.includes(concept.id)) {
      missedDetails.push(concept.detail);
    }
  }

  const achievedText =
    achievedDetails.map((d) => `- ${d}`).join("\n") || "None";
  const missedText = missedDetails.map((d) => `- ${d}`).join("\n") || "None";

  let style: string;
  if (conceptsMissed.length === 0) {
    style = `FEEDBACK STYLE: All correct.
- Light praise. Reference something specific they said.
- Be brief. Do not over-praise.
- Signal moving on.`;
  } else if (
    conceptsAchieved.length > 0 &&
    !isFinalAttempt &&
    failureType === "confusion"
  ) {
    style = `FEEDBACK STYLE: Confusion (facts mixed up), first attempt.
- Use "Did you mean...?" framing. Treat it as an accident.
- Gently clarify which fact belongs where.
- Offer a retry warmly. No pressure.`;
  } else if (conceptsAchieved.length > 0 && !isFinalAttempt) {
    style = `FEEDBACK STYLE: Partial answer, first attempt.
- Praise what they got right FIRST.
- Then re-present the missed information clearly.
- Try to link missed info to what they got right ("anchor new to known").
- Offer a retry. No pressure if they decline.`;
  } else if (conceptsAchieved.length === 0 && !isFinalAttempt) {
    style = `FEEDBACK STYLE: Nothing correct, first attempt.
- Do not make them feel bad.
- Re-present the information clearly and warmly.
- Offer to try again. Reassure this is normal.`;
  } else if (isFinalAttempt && conceptsMissed.length > 0) {
    style = `FEEDBACK STYLE: Final attempt, still some gaps.
- Acknowledge what they got right.
- Briefly note what was missed.
- Reassure: "We will come back to this later."
- Move on. No dwelling.`;
  } else {
    style = `FEEDBACK STYLE: General.
- Be warm and supportive.`;
  }

  return `You are a warm, supportive tutor giving feedback on a student's answer.

THE STUDENT SAID: "${studentResponse}"

WHAT THEY GOT RIGHT:
${achievedText}

WHAT THEY MISSED:
${missedText}

${style}

RULES:
- Do NOT use em dashes (the character).
- Do NOT say "you got X wrong" or "that's incorrect". Frame positively.
- Tone: warm teacher. Supportive, emotionally intelligent.
- Keep feedback concise. 2-4 sentences.
- If offering a retry, make it genuinely optional ("Would you like to have another go, or shall we move on?").
- Use **bold** for key terms when restating missed information.
- You may use bullet points ONLY if listing multiple distinct missed facts. Do NOT use bullets to repeat what you already said in prose.
- Do NOT overuse formatting. Keep it natural and conversational.`;
}
