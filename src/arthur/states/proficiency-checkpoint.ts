/**
 * PROFICIENCY_CHECKPOINT — non-interactive decision state.
 *
 * Runs after MACRO_VERIFY completes. Checks for missing proficiencies
 * and rolls a random trigger for spaced recall.
 *
 * Routes to:
 *   - PROFICIENCY_VERIFY if unproven concepts exist
 *   - SPACED_RECALL if triggered (30% chance) and proven concepts exist
 *   - TEACHING (next node) or METRICS if nothing to do
 */

import type { BaseState, StateResult } from "./types";
import type { StateContext } from "../core/context";
import { advanceToNextNode } from "../core/context";
import { State } from "../core/models";
import {
  SPACED_RECALL_TRIGGER_CHANCE,
  SPACED_RECALL_MAX_QUESTIONS,
  PROFICIENCY_VERIFY_MAX_QUESTIONS,
} from "../core/config";

export class ProficiencyCheckpointState implements BaseState {
  readonly stateId = State.PROFICIENCY_CHECKPOINT;
  readonly isInteractive = false;

  async execute(context: StateContext): Promise<StateResult> {
    // Only check concepts from granules that have actually been taught
    const taughtConceptIds = this.getTaughtConceptIds(context);
    const proven = new Set(context.sessionRecord.conceptsProven);
    const unproven = taughtConceptIds.filter((id) => !proven.has(id));
    const provenList = taughtConceptIds.filter((id) => proven.has(id));

    // Route 1: unproven concepts exist — go to PROFICIENCY_VERIFY
    if (unproven.length > 0) {
      context.proficiencyVerifyQueue = unproven.slice(
        0,
        PROFICIENCY_VERIFY_MAX_QUESTIONS,
      );
      context.proficiencyVerifyIndex = 0;
      return ["", State.PROFICIENCY_VERIFY];
    }

    // Route 2: roll for spaced recall
    if (provenList.length > 0 && Math.random() < SPACED_RECALL_TRIGGER_CHANCE) {
      // Pick random proven concepts, biased toward older ones
      const shuffled = [...provenList].sort(() => Math.random() - 0.5);
      context.spacedRecallQueue = shuffled.slice(
        0,
        SPACED_RECALL_MAX_QUESTIONS,
      );
      context.spacedRecallIndex = 0;
      return ["", State.SPACED_RECALL];
    }

    // Route 3: nothing to do — advance
    if (advanceToNextNode(context)) {
      return ["", State.TEACHING];
    }
    return ["", State.METRICS];
  }

  /** Get concept IDs only from granules that have been through teaching/verify. */
  private getTaughtConceptIds(context: StateContext): string[] {
    const ids: string[] = [];
    for (const node of context.lesson.nodes) {
      for (const granule of node.granules) {
        if (context.granulesToSkip.includes(granule.id)) continue;
        // Only include if we have a granule result (meaning it was taught and verified)
        if (context.granuleResults[granule.id]) {
          for (const concept of granule.concepts) {
            ids.push(concept.id);
          }
        }
      }
    }
    return ids;
  }
}
