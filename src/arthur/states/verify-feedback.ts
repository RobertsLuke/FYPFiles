/**
 * VERIFY_FEEDBACK — non-interactive bridge state.
 *
 * Generates a specific, concise, casual feedback message after a verification answer.
 * Always appears as its own message directly after the student's answer.
 * Then transitions to the next state (more verification, teaching, etc.)
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { getGranuleById } from "../core/context";
import { State } from "../core/models";
import type { Concept } from "../core/models";
import { callLlm } from "../core/llm-client";
import { assemblePrompt } from "../prompts/assembler";
import { VoiceMode } from "../voice/voice-modes";

export class VerifyFeedbackState implements BaseState {
  readonly stateId = State.VERIFY_FEEDBACK;
  readonly isInteractive = false;

  async execute(context: StateContext): Promise<StateResult> {
    const granule = getGranuleById(context, context.currentVerifyGranuleId);
    const proven = context.verifyFeedbackConceptsProven;
    const missed = context.verifyFeedbackConceptsMissed;
    const granuleComplete = context.verifyFeedbackGranuleComplete;
    const nextState = context.verifyFeedbackNextState;

    const provenDetails = proven
      .map((id) => granule?.concepts.find((c: Concept) => c.id === id)?.detail)
      .filter(Boolean) as string[];
    const missedDetails = missed
      .map((id) => granule?.concepts.find((c: Concept) => c.id === id)?.detail)
      .filter(Boolean) as string[];

    const embeddedQuestion = (context.checkpoint.embeddedQuestion as string) ?? null;

    const feedback = await this.generateFeedback(
      context,
      provenDetails,
      missedDetails,
      granuleComplete,
      embeddedQuestion,
    );

    context.verifyFeedbackConceptsProven = [];
    context.verifyFeedbackConceptsMissed = [];
    context.verifyFeedbackGranuleComplete = false;
    context.checkpoint.embeddedQuestion = null;

    return [feedback, nextState];
  }

  private async generateFeedback(
    context: StateContext,
    provenDetails: string[],
    missedDetails: string[],
    granuleComplete: boolean,
    embeddedQuestion?: string | null,
  ): Promise<string> {
    const questionNote = embeddedQuestion
      ? `\nThe student also asked a question in their answer: "${embeddedQuestion}"\nAfter giving feedback on their answer, briefly address their question too (1 sentence). Weave it in naturally.`
      : "";

    const toneRules = `TONE RULES (critical):
- Be casual and warm. Like a mate who knows the subject, not a robot.
- NEVER say "You correctly identified..." or "You demonstrated understanding of..." or any formal academic phrasing.
- NEVER use these phrases or anything like them: "nailed it", "spot on", "brilliant", "exactly right", "perfect", "well done", "great job", "awesome", "fantastic", "excellent". They are ALL banned. If you use any of these the response will be rejected.
- Be slightly enthusiastic. Arthur is genuinely pleased when students get things right. Use exclamation marks naturally but not excessively.
- Good examples: "Yep! 1930s, that's it.", "Right! Electrons and their shorter wavelength.", "The 300-year gap, that's the one!"
- Keep it to 1 short sentence. Maximum 2 if wrapping up a granule.
- Reference the actual content/answer, not the act of answering.
- Do not use em dashes.
- NEVER use the phrase "You correctly identified".`;

    if (granuleComplete && missedDetails.length === 0) {
      const prompt = `${toneRules}

The student just proved all the concepts for this topic. Give a brief wrap-up acknowledging what they covered, then say we're moving on. Keep it casual.

What they showed: ${provenDetails.join("; ")}${questionNote}`;
      return callLlm(
        assemblePrompt(prompt, VoiceMode.ENGAGED_CORRECT, context),
        "Give casual feedback.",
      );
    }

    if (granuleComplete && missedDetails.length > 0) {
      const prompt = `${toneRules}

The student got some but not all concepts. Briefly acknowledge what they got, mention we'll revisit what's outstanding later. No dwelling.

Got right: ${provenDetails.length > 0 ? provenDetails.join("; ") : "nothing this round"}
Still need: ${missedDetails.join("; ")}${questionNote}`;
      return callLlm(
        assemblePrompt(prompt, VoiceMode.MILESTONE, context),
        "Give casual feedback.",
      );
    }

    if (provenDetails.length > 0) {
      const prompt = `${toneRules}

The student got this right. Confirm what they got in a casual, slightly enthusiastic way. One sentence. We're asking more questions next so don't say we're moving on.

What they got: ${provenDetails.join("; ")}${questionNote}`;
      return callLlm(
        assemblePrompt(prompt, VoiceMode.ENGAGED_CORRECT, context),
        "Give casual feedback.",
      );
    }

    const prompt = `${toneRules}

The student got this wrong. Tell them the actual answer briefly and warmly. No fuss. One sentence.

What the answer was: ${missedDetails.join("; ")}${questionNote}`;
    return callLlm(
      assemblePrompt(prompt, VoiceMode.DOESNT_KNOW, context),
      "Give casual feedback.",
    );
  }
}
