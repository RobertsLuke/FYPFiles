export type SubjectColor = "bio" | "cs" | "phys" | "maths" | "chem";

export type LessonStatus = "complete" | "current" | "upcoming";

export type Lesson = {
  num: number;
  name: string;
  status: LessonStatus;
  pct: string; // "42%" | "100%" | "—"
  pill?: { label: string; kind: "due" | "live" };
};

export type Course = {
  id: string;
  col: SubjectColor;
  icon: string;
  name: string;
  teacher: string;
  lessonCount: number;
  pctComplete: number;
  now: string;
  next: string;
  expanded?: boolean;
  lessons: Lesson[];
};

export type Deck = {
  id: string;
  col: SubjectColor;
  icon: string;
  title: string;
  meta: string;
  progress: number; // 0..100
  done?: boolean;
};

export type CustomReview = {
  id: string;
  title: string;
  score: number; // percentage
  good?: boolean;
  topics: string[];
  meta: string;
};

export type ActiveSession = {
  id: string;
  col: SubjectColor;
  icon: string;
  title: string;
  meta: string;
  avatars: { cls: "a1" | "a2" | "a3" | "a4"; label: string }[];
};

export type Invitation = {
  id: string;
  icon: string;
  tintHex: string;
  leadIn: string;
  target: string;
  meta: string;
};

export type ResumeItem = {
  eyebrow: string;
  title: string;
  meta: string;
  icon: string;
};

export const streakDays = 12;

export const liveSession = {
  subject: "Bio",
  title: "Year 11 with Ms. Patel",
  meta: "18 students in",
};

export const lastLesson: ResumeItem = {
  eyebrow: "Last lesson",
  title: "Microscopy · Lesson 1",
  meta: "GCSE Biology · 5 of 12 cards · 8 min ago",
  icon: "📖",
};

export const lastDeck: ResumeItem = {
  eyebrow: "Last deck",
  title: "Functions & loops",
  meta: "Intro to Python · 14 cards · yesterday",
  icon: "🐍",
};

export const courses: Course[] = [
  {
    id: "bio-y11",
    col: "bio",
    icon: "🧬",
    name: "GCSE Biology · Year 11",
    teacher: "Ms. Patel",
    lessonCount: 8,
    pctComplete: 42,
    now: "L1 · Microscopy",
    next: "L2 · The cell",
    expanded: true,
    lessons: [
      { num: 0, name: "Course intro", status: "complete", pct: "100%" },
      { num: 1, name: "Microscopy techniques", status: "current", pct: "42%", pill: { label: "Due Mon", kind: "due" } },
      { num: 2, name: "The cell — structure & function", status: "upcoming", pct: "—" },
      { num: 3, name: "Photosynthesis", status: "upcoming", pct: "—" },
      { num: 4, name: "Cell division", status: "upcoming", pct: "—" },
      { num: 5, name: "Genetics intro", status: "upcoming", pct: "—" },
      { num: 6, name: "Inheritance", status: "upcoming", pct: "—" },
      { num: 7, name: "Variation & evolution", status: "upcoming", pct: "—" },
    ],
  },
  {
    id: "py-intro",
    col: "cs",
    icon: "🐍",
    name: "Intro to Python",
    teacher: "Mr. Adeyemi",
    lessonCount: 5,
    pctComplete: 30,
    now: "L2 · Functions & loops",
    next: "L3 · Data types",
    lessons: [
      { num: 1, name: "Python basics", status: "complete", pct: "100%" },
      { num: 2, name: "Functions & loops", status: "current", pct: "18%", pill: { label: "Due Wed", kind: "due" } },
      { num: 3, name: "Data types & collections", status: "upcoming", pct: "—" },
      { num: 4, name: "File I/O", status: "upcoming", pct: "—" },
      { num: 5, name: "Mini-project", status: "upcoming", pct: "—" },
    ],
  },
  {
    id: "maths-y11",
    col: "maths",
    icon: "📐",
    name: "Higher Maths · Year 11",
    teacher: "Ms. Patel",
    lessonCount: 10,
    pctComplete: 41,
    now: "L4 · Algebra basics",
    next: "L5 · Quadratics",
    lessons: [
      { num: 1, name: "Numbers & operations", status: "complete", pct: "100%" },
      { num: 2, name: "Fractions & ratios", status: "complete", pct: "100%" },
      { num: 3, name: "Indices & surds", status: "complete", pct: "100%" },
      { num: 4, name: "Algebra basics", status: "current", pct: "41%" },
      { num: 5, name: "Quadratics", status: "upcoming", pct: "—" },
      { num: 6, name: "Linear equations", status: "upcoming", pct: "—" },
      { num: 7, name: "Graphs", status: "upcoming", pct: "—" },
      { num: 8, name: "Trigonometry", status: "upcoming", pct: "—" },
      { num: 9, name: "Statistics", status: "upcoming", pct: "—" },
      { num: 10, name: "Probability", status: "upcoming", pct: "—" },
    ],
  },
];

export const decks: Deck[] = [
  { id: "d1", col: "bio", icon: "🔬", title: "Microscopy techniques", meta: "GCSE Biology · 10 cards", progress: 42 },
  { id: "d2", col: "cs", icon: "🐍", title: "Functions & loops", meta: "Intro to Python · 14 cards", progress: 18 },
  { id: "d3", col: "cs", icon: "🐍", title: "Python basics", meta: "Intro to Python · 10 cards", progress: 100, done: true },
  { id: "d4", col: "maths", icon: "📐", title: "Algebra basics", meta: "Higher Maths · 15 cards", progress: 41 },
  { id: "d5", col: "bio", icon: "🧬", title: "Photosynthesis", meta: "GCSE Biology · 12 cards", progress: 66 },
  { id: "d6", col: "phys", icon: "⚛️", title: "Newton's laws", meta: "Mechanics · 9 cards", progress: 55 },
  { id: "d7", col: "chem", icon: "🧪", title: "Atomic bonding", meta: "Chemistry · 6 cards", progress: 0 },
  { id: "d8", col: "bio", icon: "🧫", title: "Cell division", meta: "GCSE Biology · 8 cards", progress: 0 },
];

export const customReviews: CustomReview[] = [
  {
    id: "rv1",
    title: "Algebra & graphs · weak spots",
    score: 62,
    topics: ["linear equations", "gradients", "intercepts"],
    meta: "9 cards · Generated yesterday from Higher Maths · Lessons 4–6",
  },
  {
    id: "rv2",
    title: "Biology recap",
    score: 78,
    good: true,
    topics: ["osmosis", "cell division", "glucose"],
    meta: "12 cards · Generated 3 days ago across GCSE Biology",
  },
];

export const activeSessions: ActiveSession[] = [
  {
    id: "ss1",
    col: "bio",
    icon: "🧬",
    title: "Year 11 Biology",
    meta: "Hosted by Ms. Patel · started 8 min ago · 18 students in",
    avatars: [
      { cls: "a1", label: "S" },
      { cls: "a2", label: "A" },
      { cls: "a3", label: "J" },
      { cls: "a4", label: "+15" },
    ],
  },
  {
    id: "ss2",
    col: "cs",
    icon: "🐍",
    title: "Sam's Python study group",
    meta: "Peer session · started 14 min ago · 4 friends",
    avatars: [
      { cls: "a1", label: "S" },
      { cls: "a2", label: "M" },
      { cls: "a3", label: "K" },
      { cls: "a4", label: "J" },
    ],
  },
];

export const invitations: Invitation[] = [
  {
    id: "inv1",
    icon: "✉",
    tintHex: "#4ea3ff",
    leadIn: "Aisha invited you to",
    target: "Maths revision",
    meta: "Peer study session · 3 friends · scheduled Mon 15 Apr · 19:00",
  },
];
