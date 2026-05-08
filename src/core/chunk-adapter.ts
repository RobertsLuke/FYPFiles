/**
 * Adaptive chunking — adjusts how many concepts/points are taught per chunk
 * based on the student's retention patterns.
 *
 * First-time students start at DEFAULT_CHUNK_TARGET_POINTS (3).
 * After enough data (3+ completed granules), the target adjusts:
 *   - High first-attempt pass rate (≥80%) → increase by 1
 *   - Low first-attempt pass rate (≤40%) → decrease by 1
 *   - Otherwise → no change
 *
 * Hard bounds: [CHUNK_MIN_POINTS, CHUNK_MAX_POINTS] from config.
 */

import type { StateContext } from "./context";
import {
  DEFAULT_CHUNK_TARGET_POINTS,
  CHUNK_MIN_POINTS,
  CHUNK_MAX_POINTS,
} from "./config";

/**
 * Returns the effective chunk target points for this student.
 */
export function getEffectiveChunkTarget(ctx: StateContext): number {
  if (ctx.studentProfile.chunkingPreference !== null) {
    return clamp(
      ctx.studentProfile.chunkingPreference,
      CHUNK_MIN_POINTS,
      CHUNK_MAX_POINTS,
    );
  }
  return DEFAULT_CHUNK_TARGET_POINTS;
}

/**
 * Recalculates chunkingPreference based on recent verify results.
 * Call after each chunk verification cycle completes.
 */
export function updateChunkingPreference(ctx: StateContext): void {
  const results = Object.values(ctx.granuleResults);
  const completed = results.filter((r) => r.passed || r.deferred);

  // Not enough data yet
  if (completed.length < 3) return;

  // Look at last 5 completed granules
  const recent = completed.slice(-5);
  const firstAttemptPasses = recent.filter(
    (r) => r.passed && r.attempts.length === 1,
  ).length;
  const passRate = firstAttemptPasses / recent.length;

  const current =
    ctx.studentProfile.chunkingPreference ?? DEFAULT_CHUNK_TARGET_POINTS;

  if (passRate >= 0.8 && current < CHUNK_MAX_POINTS) {
    ctx.studentProfile.chunkingPreference = current + 1;
  } else if (passRate <= 0.4 && current > CHUNK_MIN_POINTS) {
    ctx.studentProfile.chunkingPreference = current - 1;
  } else {
    // Solidify the value even if no change
    ctx.studentProfile.chunkingPreference = current;
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
