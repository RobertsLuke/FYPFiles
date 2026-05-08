/**
 * Lesson Thread — builds a contextual summary of lesson progress
 * for injection into every LLM prompt.
 *
 * This gives the LLM awareness of:
 *   - What has been taught and what the student proved/missed
 *   - What is currently being taught
 *   - What hasn't been covered yet
 *
 * The state machine controls flow. This just gives the LLM context
 * so it generates appropriate, non-repetitive, on-topic responses.
 */

import type { StateContext } from "./context";

export function buildLessonThread(ctx: StateContext): string {
  const lesson = ctx.lesson;
  const proven = new Set(ctx.sessionRecord.conceptsProven);

  const completed: string[] = [];
  const current: string[] = [];
  const upcoming: string[] = [];

  for (let ni = 0; ni < lesson.nodes.length; ni++) {
    const node = lesson.nodes[ni];

    for (const granule of node.granules) {
      // Skipped via grounding
      if (ctx.granulesToSkip.includes(granule.id)) {
        completed.push(`- ${granule.id} (skipped — student demonstrated in grounding)`);
        continue;
      }

      const hasResult = !!ctx.granuleResults[granule.id];
      const isCurrentGranule =
        ni === ctx.currentNodeIndex &&
        node.granules.indexOf(granule) === ctx.currentGranuleIndex;

      if (hasResult && !isCurrentGranule) {
        // Completed — show concept status
        const conceptStatus = granule.concepts
          .map((c) => `${proven.has(c.id) ? "✓" : "✗"} ${c.id}`)
          .join(", ");
        completed.push(`- ${granule.id}: ${conceptStatus}`);
      } else if (isCurrentGranule) {
        const conceptStatus = granule.concepts
          .map((c) => `${proven.has(c.id) ? "✓" : "·"} ${c.detail}`)
          .join("\n    ");
        current.push(`- ${granule.id} [${node.title}]\n    ${conceptStatus}`);
      } else {
        upcoming.push(`- ${granule.id}`);
      }
    }
  }

  let thread = `## Lesson Progress: ${lesson.title}\n`;

  if (completed.length > 0) {
    thread += `\n### Covered\n${completed.join("\n")}\n`;
  }

  if (current.length > 0) {
    thread += `\n### Currently Active\n${current.join("\n")}\n`;
  }

  if (upcoming.length > 0) {
    thread += `\n### Not Yet Taught\n${upcoming.join("\n")}\n`;
  }

  thread += `\nIMPORTANT: Do NOT reference, test, or ask about concepts from the "Not Yet Taught" section. Only work with material from "Covered" and "Currently Active".`;

  // Add recent conversation recap (last 10 exchanges) so Arthur can reference earlier discussion
  const recent = ctx.conversationHistory.slice(-20); // 10 exchanges = 20 entries
  if (recent.length > 0) {
    thread += `\n\n## Recent Conversation\n`;
    for (const entry of recent) {
      const role = entry.role === "tutor" ? "Arthur" : "Student";
      // Truncate long messages to keep prompt manageable
      const content = entry.content.length > 150
        ? entry.content.slice(0, 150) + "..."
        : entry.content;
      thread += `${role}: ${content}\n`;
    }
    thread += `\nYou can reference earlier points from this conversation where appropriate. Don't force it, but if a natural connection exists, use it.`;
  }

  return thread;
}
