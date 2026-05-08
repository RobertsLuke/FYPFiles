/**
 * Concept tracker — pure functions for querying proven/missed concepts and progress.
 *
 * Follows the same pattern as lesson-loader.ts: stateless functions that
 * read from StateContext without mutating it.
 */

import type { StateContext } from "./context";
import type { Lesson, Granule } from "./models";

/** All unique concept IDs proven across the session. */
export function getProvenConcepts(ctx: StateContext): Set<string> {
  return new Set(ctx.sessionRecord.conceptsProven);
}

/** Total proven concepts count. */
export function getProvenConceptCount(ctx: StateContext): number {
  return ctx.sessionRecord.conceptsProven.length;
}

/** Total possible concepts in a lesson. */
export function getTotalConceptCount(lesson: Lesson): number {
  return lesson.totalPoints;
}

/** Fraction of lesson concepts proven (0.0 – 1.0). */
export function getOverallProgress(ctx: StateContext): number {
  if (ctx.lesson.totalPoints === 0) return 1;
  return ctx.sessionRecord.conceptsProven.length / ctx.lesson.totalPoints;
}

/** Concepts proven for a specific granule (deduped across all attempts). */
export function getGranuleProvenConcepts(
  ctx: StateContext,
  granuleId: string,
): string[] {
  const result = ctx.granuleResults[granuleId];
  if (!result) return [];
  const proven = new Set<string>();
  for (const attempt of result.attempts) {
    for (const conceptId of attempt.conceptsAchieved) {
      proven.add(conceptId);
    }
  }
  return [...proven];
}

/**
 * Concepts the student still hasn't proven for a granule.
 * This is the re-teach targeting function — tells you exactly which
 * concepts to focus on when re-teaching.
 */
export function getGranuleMissedConcepts(
  ctx: StateContext,
  granule: Granule,
): string[] {
  const proven = new Set(getGranuleProvenConcepts(ctx, granule.id));
  return granule.concepts.filter((c) => !proven.has(c.id)).map((c) => c.id);
}

/** Node-level progress: fraction of concepts proven in a given node. */
export function getNodeProgress(
  ctx: StateContext,
  nodeIndex: number,
): number {
  const node = ctx.lesson.nodes[nodeIndex];
  if (!node) return 0;
  const totalConcepts = node.granules.reduce(
    (sum, g) => sum + g.concepts.length,
    0,
  );
  if (totalConcepts === 0) return 1;
  let proven = 0;
  for (const granule of node.granules) {
    proven += getGranuleProvenConcepts(ctx, granule.id).length;
  }
  return proven / totalConcepts;
}
