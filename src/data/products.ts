// Temporary catalogue data for the Store page.

export type CourseColor = "bio" | "cs" | "phys" | "maths" | "chem";

export type Course = {
  id: string;
  title: string;
  teacher: string;
  lessons: number;
  price: "Free" | string;
  emoji: string;
  color: CourseColor;
  added?: boolean;
};

export type SidebarCount = number | "soon";

export type SidebarItem = {
  id: string;
  label: string;
  count?: SidebarCount;
};

export type SidebarGroup = {
  id: string;
  title: string;
  items: SidebarItem[];
};

export type SlideTheme = "ios" | "arthur" | "live" | "game";

export type Slide = {
  id: string;
  theme: SlideTheme;
  eyebrow: string;
  nameHtml: string;
  tagline: string;
  cta: string;
  visual: string;
};

export const sidebarGroups: SidebarGroup[] = [
  {
    id: "featured",
    title: "Featured",
    items: [{ id: "showcase", label: "Showcase" }],
  },
  {
    id: "courses",
    title: "Courses",
    items: [
      { id: "all", label: "All courses", count: 42 },
      { id: "biology", label: "Biology", count: 8 },
      { id: "maths", label: "Maths", count: 12 },
      { id: "cs", label: "CS", count: 9 },
      { id: "physics", label: "Physics", count: 7 },
      { id: "chemistry", label: "Chemistry", count: 6 },
    ],
  },
  {
    id: "other",
    title: "Other products",
    items: [
      { id: "ios", label: "KASM iOS" },
      { id: "arthur", label: "Arthur" },
      { id: "live", label: "Live Teaching" },
      { id: "books", label: "Books" },
      { id: "games", label: "Games", count: "soon" },
    ],
  },
];

export const slides: Slide[] = [
  {
    id: "arthur",
    theme: "arthur",
    eyebrow: "Featured · Arthur",
    nameHtml: "A tutor<br/>who knows you.",
    tagline: "Adaptive AI tutoring grounded in your courses.",
    cta: "Try Arthur",
    visual: "\u{1F916}",
  },
  {
    id: "ios",
    theme: "ios",
    eyebrow: "Featured · KASM iOS",
    nameHtml: "Scan it.<br/>Learn it.",
    tagline: "AR textbook scanning + Arthur tutoring.",
    cta: "App Store",
    visual: "\u{1F4F1}",
  },
  {
    id: "live",
    theme: "live",
    eyebrow: "Featured · Live Teaching",
    nameHtml: "Teach<br/>in real time.",
    tagline: "Push to every device, instantly.",
    cta: "For teachers",
    visual: "\u{1F4E1}",
  },
  {
    id: "game",
    theme: "game",
    eyebrow: "Coming soon",
    nameHtml: "Two new<br/>games.",
    tagline: "YOU vs CHU and U.",
    cta: "Notify me",
    visual: "\u{1F3AE}",
  },
];

export const popularCourses: Course[] = [
  {
    id: "gcse-bio-y11",
    title: "GCSE Biology \u00B7 Year 11",
    teacher: "Ms. Patel",
    lessons: 8,
    price: "Free",
    emoji: "\u{1F9EC}",
    color: "bio",
  },
  {
    id: "intro-python",
    title: "Intro to Python",
    teacher: "Mr. Adeyemi",
    lessons: 5,
    price: "Free",
    emoji: "\u{1F40D}",
    color: "cs",
    added: true,
  },
  {
    id: "higher-maths-y11",
    title: "Higher Maths \u00B7 Year 11",
    teacher: "Ms. Patel",
    lessons: 10,
    price: "Free",
    emoji: "\u{1F4D0}",
    color: "maths",
  },
  {
    id: "mechanics-foundations",
    title: "Mechanics foundations",
    teacher: "Dr. Okafor",
    lessons: 6,
    price: "Free",
    emoji: "\u269B\uFE0F",
    color: "phys",
  },
];
