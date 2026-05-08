export type ActivityRating = 2 | 3 | 4 | 5;
export type ActivityKind = "rated" | "note";

export interface RatedActivityItem {
  id: string;
  kind: "rated";
  rating: ActivityRating;
  title: string;
  meta: string;
  when: string;
}

export interface NoteActivityItem {
  id: string;
  kind: "note";
  title: string;
  meta: string;
  when: string;
}

export type ActivityItem = RatedActivityItem | NoteActivityItem;

export const ACTIVITY_ITEMS: ActivityItem[] = [
  { id: "a1", kind: "rated", rating: 5, title: "Photosynthesis · Card 8", meta: "Easy · chlorophyll absorbs red and blue", when: "9 min ago" },
  { id: "a2", kind: "rated", rating: 4, title: "Photosynthesis · Card 7", meta: "Good · light-dependent reactions", when: "11 min ago" },
  { id: "a3", kind: "note", title: "Sam invited you to Python practice", meta: "Peer session · 4 friends", when: "2h" },
  { id: "a4", kind: "rated", rating: 3, title: "Algebra · Card 4", meta: "Okay · solving for x", when: "yesterday" },
  { id: "a5", kind: "rated", rating: 2, title: "Algebra · Card 3", meta: "Hard · quadratic factoring", when: "yesterday" },
];

export interface HeatmapCell {
  date: string;
  intensity: 0 | 1 | 2 | 3 | 4;
}

// 5x7 sample heatmap — not rendered by variant A but exported per spec.
export const HEATMAP_CELLS: HeatmapCell[] = Array.from({ length: 35 }, (_, i) => ({
  date: `d-${i}`,
  intensity: (((i * 7) % 5) as 0 | 1 | 2 | 3 | 4),
}));

export interface StreakState {
  days: number;
  label: string;
}

export const STREAK: StreakState = { days: 12, label: "Day streak" };

export const AI_INSIGHT: string = "Algebra accuracy slipped 12% — review recommended.";

export interface LiveTile {
  id: string;
  title: string;
  host: string;
  attending: number;
  startedMinutesAgo: number;
}

export const LIVE_TILE: LiveTile = {
  id: "live_y11_bio",
  title: "Year 11 Biology",
  host: "Ms. Patel",
  attending: 18,
  startedMinutesAgo: 12,
};

export interface HomeStat {
  value: string;
  label: string;
}

export const HOME_STATS: HomeStat[] = [
  { value: "68%", label: "Week" },
  { value: "4", label: "Due" },
];

export interface ResumeState {
  eyebrow: string;
  title: string;
  meta: string;
  emoji: string;
}

export const RESUME: ResumeState = {
  eyebrow: "Resume",
  title: "Microscopy techniques · Lesson 1",
  meta: "GCSE Biology · 5 of 12 cards · 8 min ago",
  emoji: "🧬",
};

export const SUB_GREETING: string = "Picking up Microscopy where you left off · 1 live session you're invited to.";
