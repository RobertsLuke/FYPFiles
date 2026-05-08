export type SubjectColor = "bio" | "cs" | "phys" | "maths" | "chem";

export type PersonalStat = {
  value: string;
  label: string;
  delta: string;
  direction: "up" | "down";
};

export type HeatmapCell = { level: 0 | 1 | 2 | 3 | 4 };

export type SubjectMastery = {
  name: string;
  pct: number;
  color: string;
};

export type TopicRow = {
  name: string;
  subject: string;
  col: SubjectColor;
  pct: number;
};

export type RatingBucket = {
  rating: 1 | 2 | 3 | 4 | 5;
  count: number;
  heightPct: number;
};

export type AiInsight = {
  tag: string;
  title: string;
  meta: string;
  cta: string;
};

export const personalStats: PersonalStat[] = [
  { value: "74%", label: "Week mastery", delta: "+6% vs last", direction: "up" },
  { value: "81%", label: "Accuracy", delta: "+3%", direction: "up" },
  { value: "2h 45m", label: "Time on task", delta: "+22m", direction: "up" },
  { value: "46", label: "Cards mastered", delta: "+12", direction: "up" },
];

export const aiInsight: AiInsight = {
  tag: "AI insight",
  title:
    "BODMAS questions are consistently rated 1–2 across your sessions — you're getting print statements and strings right but arithmetic order trips you up.",
  meta: "3 BODMAS cards rated poorly. Your print() and string quoting accuracy is strong at 92%.",
  cta: "+ Build BODMAS review",
};

// 17 columns × 7 rows = 119 cells. 0 = empty.
export const heatmap: HeatmapCell[] = [
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 0 }, { level: 1 }, { level: 0 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 0 }, { level: 1 }, { level: 2 }, { level: 1 }, { level: 0 }, { level: 0 }, { level: 0 },
  { level: 1 }, { level: 2 }, { level: 3 }, { level: 2 }, { level: 1 }, { level: 0 }, { level: 0 },
  { level: 2 }, { level: 3 }, { level: 3 }, { level: 2 }, { level: 1 }, { level: 0 }, { level: 0 },
  { level: 1 }, { level: 2 }, { level: 4 }, { level: 3 }, { level: 2 }, { level: 1 }, { level: 0 },
  { level: 2 }, { level: 3 }, { level: 4 }, { level: 4 }, { level: 3 }, { level: 2 }, { level: 1 },
  { level: 3 }, { level: 4 }, { level: 4 }, { level: 3 }, { level: 3 }, { level: 2 }, { level: 1 },
  { level: 2 }, { level: 3 }, { level: 4 }, { level: 4 }, { level: 3 }, { level: 2 }, { level: 1 },
  { level: 4 }, { level: 4 }, { level: 3 }, { level: 2 }, { level: 1 }, { level: 0 }, { level: 0 },
];

export const heatmapMonths = ["Jan", "Feb", "Mar", "Apr"];
export const heatmapWeekdays = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
export const heatmapTotalSessions = 34;

export const subjectMastery: SubjectMastery[] = [
  { name: "Python", pct: 74, color: "#4ea3ff" },
  { name: "Biology", pct: 88, color: "#19c37d" },
  { name: "Maths", pct: 41, color: "#a855f7" },
  { name: "Physics", pct: 28, color: "#ff6b35" },
  { name: "Chemistry", pct: 12, color: "#ef4444" },
];

export const strongestTopics: TopicRow[] = [
  { name: "Print statements", subject: "Python", col: "cs", pct: 95 },
  { name: "String quoting", subject: "Python", col: "cs", pct: 92 },
];

export const needsWorkTopics: TopicRow[] = [
  { name: "BODMAS / order of ops", subject: "Python", col: "cs", pct: 38 },
  { name: "Fixing syntax errors", subject: "Python", col: "cs", pct: 54 },
];

export const ratingDistribution: RatingBucket[] = [
  { rating: 1, count: 3, heightPct: 16 },
  { rating: 2, count: 5, heightPct: 28 },
  { rating: 3, count: 8, heightPct: 42 },
  { rating: 4, count: 14, heightPct: 74 },
  { rating: 5, count: 19, heightPct: 100 },
];

export const headline = {
  prefix: "You're ",
  accent: "on a 12 day streak",
  suffix: ". Strongest in Python print statements, weakest in BODMAS.",
};

// ─── Teaching Analysis (teacher dashboard) ──────────────────────────────────

export type StudentPerformance = {
  name: string;
  avatar: string;
  sessionsCompleted: number;
  avgRating: number;
  conceptsMastered: number;
  conceptsTotal: number;
  weakestConcept: string;
};

export type ConceptDifficulty = {
  concept: string;
  avgRating: number;
  totalAttempts: number;
  studentCount: number;
  passRate: number;
};

export type SessionSummary = {
  date: string;
  lessonTitle: string;
  studentCount: number;
  avgRating: number;
  completionRate: number;
  hardestCard: string;
};

export const classOverview = {
  totalStudents: 24,
  avgMastery: 68,
  sessionsThisWeek: 3,
  avgSessionRating: 3.4,
};

export const studentPerformances: StudentPerformance[] = [
  { name: "Emma Wilson", avatar: "E", sessionsCompleted: 5, avgRating: 4.2, conceptsMastered: 4, conceptsTotal: 4, weakestConcept: "—" },
  { name: "James Chen", avatar: "J", sessionsCompleted: 4, avgRating: 3.8, conceptsMastered: 3, conceptsTotal: 4, weakestConcept: "BODMAS" },
  { name: "Aisha Patel", avatar: "A", sessionsCompleted: 5, avgRating: 3.1, conceptsMastered: 2, conceptsTotal: 4, weakestConcept: "String quoting" },
  { name: "Sam Taylor", avatar: "S", sessionsCompleted: 3, avgRating: 2.4, conceptsMastered: 1, conceptsTotal: 4, weakestConcept: "BODMAS" },
  { name: "Olivia Brown", avatar: "O", sessionsCompleted: 5, avgRating: 4.6, conceptsMastered: 4, conceptsTotal: 4, weakestConcept: "—" },
  { name: "Noah Davis", avatar: "N", sessionsCompleted: 4, avgRating: 3.5, conceptsMastered: 3, conceptsTotal: 4, weakestConcept: "Printing numbers" },
  { name: "Maya Singh", avatar: "M", sessionsCompleted: 2, avgRating: 1.8, conceptsMastered: 1, conceptsTotal: 4, weakestConcept: "BODMAS" },
  { name: "Liam O'Brien", avatar: "L", sessionsCompleted: 5, avgRating: 3.9, conceptsMastered: 3, conceptsTotal: 4, weakestConcept: "String quoting" },
];

export const conceptDifficulties: ConceptDifficulty[] = [
  { concept: "Print statements", avgRating: 4.6, totalAttempts: 96, studentCount: 24, passRate: 96 },
  { concept: "String quoting", avgRating: 3.8, totalAttempts: 96, studentCount: 24, passRate: 83 },
  { concept: "Printing numbers", avgRating: 4.1, totalAttempts: 96, studentCount: 24, passRate: 88 },
  { concept: "BODMAS / order of ops", avgRating: 2.3, totalAttempts: 144, studentCount: 24, passRate: 46 },
];

export const recentSessions: SessionSummary[] = [
  { date: "Today", lessonTitle: "Programming Essentials", studentCount: 22, avgRating: 3.2, completionRate: 85, hardestCard: "print(5 + 4 * 3)" },
  { date: "Yesterday", lessonTitle: "Programming Essentials", studentCount: 24, avgRating: 3.4, completionRate: 92, hardestCard: "print(20 - 3 * 4)" },
  { date: "Mon 21 Apr", lessonTitle: "Programming Essentials", studentCount: 18, avgRating: 3.0, completionRate: 78, hardestCard: "Fix: print(Goodbye)" },
];

export const classRatingDistribution: RatingBucket[] = [
  { rating: 1, count: 18, heightPct: 19 },
  { rating: 2, count: 32, heightPct: 34 },
  { rating: 3, count: 45, heightPct: 47 },
  { rating: 4, count: 68, heightPct: 72 },
  { rating: 5, count: 95, heightPct: 100 },
];
