/**
 * Lesson loader — validation utilities for lesson data.
 *
 * Since we bake lesson data directly into TypeScript (no YAML at runtime),
 * this module provides validation and helper functions.
 */

import type { Lesson } from "./models";

export function validateLesson(lesson: Lesson): void {
  let calculatedTotal = 0;

  for (const node of lesson.nodes) {
    for (const granule of node.granules) {
      if (granule.points !== granule.concepts.length) {
        throw new Error(
          `Granule '${granule.id}': points (${granule.points}) != number of concepts (${granule.concepts.length})`,
        );
      }
      calculatedTotal += granule.points;
    }
  }

  if (lesson.totalPoints !== calculatedTotal) {
    throw new Error(
      `Lesson total_points (${lesson.totalPoints}) != calculated sum (${calculatedTotal})`,
    );
  }
}

export function getAllGranuleIds(lesson: Lesson): string[] {
  const ids: string[] = [];
  for (const node of lesson.nodes) {
    for (const granule of node.granules) {
      ids.push(granule.id);
    }
  }
  return ids;
}

export function getGroundingContext(lesson: Lesson): string {
  const lines: string[] = [];
  for (const node of lesson.nodes) {
    lines.push(`Node: ${node.title}`);
    for (const granule of node.granules) {
      lines.push(`  Granule: ${granule.id} (${granule.points} points)`);
      for (const concept of granule.concepts) {
        lines.push(`    - ${concept.id}: ${concept.detail}`);
      }
    }
  }
  return lines.join("\n");
}
