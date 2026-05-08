// Temp data for the Teach page.

export type LiveSession = {
  id: string;
  title: string;
  subtitle: string;
  minutesIn: number;
  studentsPresent: number;
  studentsTotal: number;
};

export type Invitation = {
  id: string;
  from: string;
  className: string;
  sentAt: string;
};

export type ClassColor = "bio" | "cs" | "maths";

export type TeachClass = {
  id: string;
  name: string;
  meta: string;
  icon: string;
  color: ClassColor;
  students: number;
  live?: boolean;
  avatars: { label: string; variant: "a1" | "a2" | "a3" | "a4" }[];
};

export type ScheduleEntry = {
  id: string;
  time: string;
  when: string;
  name: string;
  meta: string;
};

export type CalendarDay = {
  day: number;
  muted?: boolean;
  today?: boolean;
  hasEvent?: boolean;
};

export const liveSessions: LiveSession[] = [
  {
    id: "live-1",
    title: "Year 11 Biology",
    subtitle: "Photosynthesis",
    minutesIn: 12,
    studentsPresent: 18,
    studentsTotal: 24,
  },
];

export const invitations: Invitation[] = [];

export const teachClasses: TeachClass[] = [
  {
    id: "cls-bio",
    name: "Year 11 Biology",
    meta: "GCSE Biology · 24 students · live now",
    icon: "🧬",
    color: "bio",
    students: 24,
    live: true,
    avatars: [
      { label: "S", variant: "a1" },
      { label: "A", variant: "a2" },
      { label: "J", variant: "a3" },
      { label: "+21", variant: "a4" },
    ],
  },
  {
    id: "cls-maths",
    name: "Year 10 Maths",
    meta: "Higher Maths · 28 students",
    icon: "📐",
    color: "maths",
    students: 28,
    avatars: [
      { label: "M", variant: "a1" },
      { label: "K", variant: "a2" },
      { label: "N", variant: "a3" },
      { label: "+25", variant: "a4" },
    ],
  },
  {
    id: "cls-cs",
    name: "After-school code club",
    meta: "Intro to Python · 15 students",
    icon: "🐍",
    color: "cs",
    students: 15,
    avatars: [
      { label: "D", variant: "a1" },
      { label: "P", variant: "a2" },
      { label: "R", variant: "a3" },
      { label: "+12", variant: "a4" },
    ],
  },
];

export const upcomingSchedule: ScheduleEntry[] = [
  {
    id: "sch-1",
    time: "11:45",
    when: "In 75m",
    name: "Year 10 Maths · Algebra warmup",
    meta: "28 students · scheduled",
  },
  {
    id: "sch-2",
    time: "15:30",
    when: "After school",
    name: "Code club · Functions intro",
    meta: "15 students · scheduled",
  },
];

export const calendarMonth = "April 2026";
export const calendarToday = "Today · Mon 13 April";

export const calendarDays: CalendarDay[] = [
  { day: 31, muted: true },
  { day: 1 },
  { day: 2 },
  { day: 3 },
  { day: 4, hasEvent: true },
  { day: 5 },
  { day: 6 },
  { day: 7 },
  { day: 8, hasEvent: true },
  { day: 9 },
  { day: 10, hasEvent: true },
  { day: 11 },
  { day: 12 },
  { day: 13, today: true, hasEvent: true },
  { day: 14, hasEvent: true },
  { day: 15, hasEvent: true },
  { day: 16 },
  { day: 17 },
  { day: 18 },
  { day: 19 },
  { day: 20 },
];
