/**
 * Prompt builder for the METRICS state — end-of-lesson summary.
 */

export interface MetricsSummaryData {
  lessonTitle: string;
  conceptsProven: number;
  conceptsTotal: number;
  progressPercent: number;
  nodeBreakdown: Array<{ title: string; progressPercent: number }>;
  granuleStats: {
    skippedFromGrounding: number;
    passedFirstAttempt: number;
    passedMultipleAttempts: number;
    deferred: number;
  };
  weaknesses: Array<{ granuleId: string; missed: string[]; nature: string }>;
  misconceptionsSummary: {
    total: number;
    resolved: number;
    active: number;
  };
  averageResponseTimeMs: number;
  sessionDurationMs: number;
  dominantSignal: string;
}

export function buildMetricsPrompt(data: MetricsSummaryData): string {
  return `You are delivering an end-of-lesson summary to the student.

## Session Data
- Lesson: "${data.lessonTitle}"
- Score: ${data.conceptsProven} out of ${data.conceptsTotal} concepts (${data.progressPercent}%)
- Session duration: ${Math.round(data.sessionDurationMs / 1000 / 60)} minutes
- Average response time: ${Math.round(data.averageResponseTimeMs / 1000)}s
- Dominant learning signal: ${data.dominantSignal}

## Topic Breakdown
${data.nodeBreakdown.map((n) => `- ${n.title}: ${n.progressPercent}%`).join("\n")}

## Granule Stats
- Skipped (already knew): ${data.granuleStats.skippedFromGrounding}
- Passed first attempt: ${data.granuleStats.passedFirstAttempt}
- Passed after retry: ${data.granuleStats.passedMultipleAttempts}
- Deferred (not yet mastered): ${data.granuleStats.deferred}

## Weaknesses
${data.weaknesses.length > 0 ? data.weaknesses.map((w) => `- ${w.nature}`).join("\n") : "None"}

## Misconceptions
- Total detected: ${data.misconceptionsSummary.total}
- Resolved during session: ${data.misconceptionsSummary.resolved}
- Still active: ${data.misconceptionsSummary.active}

## Instructions
Write a brief, warm end-of-lesson summary (4-6 sentences) addressed directly to the student:
1. State their score naturally.
2. Highlight 1-2 specific strengths based on the data above.
3. If there are weaknesses or active misconceptions, mention 1-2 areas to revisit. Be encouraging, not critical.
4. Tell them they can check the Dashboard tab for a full breakdown of their performance.
5. Keep it conversational. Do not use bullet points, headers, or lists.
6. Do not use em dashes.`;
}
