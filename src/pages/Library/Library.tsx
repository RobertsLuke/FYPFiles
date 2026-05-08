import { useState, useMemo } from "react";
import { Icon } from "../../components/ui/Icon";
import "./Library.css";

export interface LibraryProps {
  onOpenLesson: (lessonPath: string) => void;
}

// ── Data ────────────────────────────────────────────────────────────────────
type SubjectColor = "bio" | "cs" | "phys" | "maths" | "chem";

interface Course {
  id: string;
  title: string;
  teacher: string;
  code: string;
  lessonCount: number;
  progressPct: number;
  color: SubjectColor;
  icon: string;
  institution: string;
  firstLessonPath?: string;
}

interface CustomLesson {
  id: string;
  title: string;
  topics: string[];
  scorePct: number;
  generatedAgo: string;
  cardCount: number;
}

const COURSES: Course[] = [
  {
    id: "bio-microscopy",
    title: "GCSE Biology · Year 11",
    teacher: "Ms. Patel",
    code: "BIO11",
    lessonCount: 8,
    progressPct: 42,
    color: "bio",
    icon: "🧬",
    institution: "KASM",
    firstLessonPath: "/data/microscopy.yaml",
  },
  {
    id: "cs-python",
    title: "Intro to Python",
    teacher: "Mr. Adeyemi",
    code: "PY01",
    lessonCount: 5,
    progressPct: 30,
    color: "cs",
    icon: "🐍",
    institution: "Self-study",
    firstLessonPath: "/data/python-basics.yaml",
  },
  {
    id: "cs-functions",
    title: "Python · Functions &amp; loops",
    teacher: "Mr. Adeyemi",
    code: "PY02",
    lessonCount: 6,
    progressPct: 18,
    color: "cs",
    icon: "🐍",
    institution: "Self-study",
    firstLessonPath: "/data/python-functions-loops.yaml",
  },
];

const CUSTOM_LESSONS: CustomLesson[] = [
  {
    id: "c1",
    title: "Weak spots · Biology review",
    topics: ["osmosis", "cell division", "glucose"],
    scorePct: 78,
    generatedAgo: "3 days ago",
    cardCount: 12,
  },
];

// ── Component ───────────────────────────────────────────────────────────────
export function Library({ onOpenLesson }: LibraryProps) {
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const byInstitution = useMemo(() => {
    const map = new Map<string, Course[]>();
    for (const c of COURSES) {
      if (!map.has(c.institution)) map.set(c.institution, []);
      map.get(c.institution)!.push(c);
    }
    return [...map.entries()];
  }, []);

  const searching = query.trim().length > 0;
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COURSES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.teacher.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="lib">
      {/* Search row */}
      <div className="lib-search-row">
        <div className="lib-search">
          <Icon name="magnifyingglass" size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, teachers, codes…"
          />
        </div>
        <button
          className={`lib-filter-btn${filterOpen ? " has-filter" : ""}`}
          onClick={() => setFilterOpen((o) => !o)}
          aria-label="Filter"
        >
          <Icon name="line.3.horizontal.decrease.circle" size={16} />
        </button>
      </div>

      {/* Filter panel (slide down) */}
      {filterOpen && <FilterPanel />}

      {searching ? (
        <SearchResults results={searchResults} onOpen={(c) => c.firstLessonPath && onOpenLesson(c.firstLessonPath)} />
      ) : (
        <>
          {/* My courses */}
          <div className="lib-sec-head">
            <div className="t">My courses</div>
            <div className="link">Find more</div>
          </div>

          {COURSES.length === 0 ? (
            <div className="lib-empty">
              <div className="ttl">No courses yet</div>
              <div className="sub">Find a course from your teacher or institution, or enter a code you've been given.</div>
              <button className="lib-cta">🔎 Find courses</button>
            </div>
          ) : (
            byInstitution.map(([inst, courses]) => (
              <div key={inst} className="lib-inst-group">
                <div className="lib-inst-head">
                  <Icon name="building.2" size={14} />
                  {inst}
                </div>
                {courses.map((c) => (
                  <CourseCard key={c.id} course={c} onOpen={() => c.firstLessonPath && onOpenLesson(c.firstLessonPath)} />
                ))}
              </div>
            ))
          )}

          {/* Custom lessons */}
          <div className="lib-sec-head" style={{ marginTop: 18 }}>
            <div className="t">Custom lessons</div>
            {CUSTOM_LESSONS.length > 0 && <div className="link">Create</div>}
          </div>

          {CUSTOM_LESSONS.length === 0 ? (
            <div className="lib-empty">
              <div className="ttl">No custom lessons yet</div>
              <div className="sub">Generate a focused review from your weakest topics across all courses.</div>
              <button className="lib-cta">+ Create your first</button>
            </div>
          ) : (
            CUSTOM_LESSONS.map((cl) => <CustomLessonCard key={cl.id} lesson={cl} />)
          )}
        </>
      )}
    </div>
  );
}

function FilterPanel() {
  return (
    <div className="lib-filter-panel">
      <div>
        <div className="fg-title">Subject</div>
        <div className="fg">
          <Chip active>All</Chip>
          <Chip>Biology</Chip>
          <Chip>Physics</Chip>
          <Chip>CS</Chip>
          <Chip>Maths</Chip>
          <Chip>Chemistry</Chip>
        </div>
      </div>
      <div>
        <div className="fg-title">Level</div>
        <div className="fg">
          <Chip>Primary</Chip>
          <Chip active>Secondary</Chip>
          <Chip>University</Chip>
        </div>
      </div>
      <div>
        <div className="fg-title">Teacher</div>
        <div className="fg">
          <Chip active>Any</Chip>
          <Chip>Ms. Patel</Chip>
          <Chip>Mr. Adeyemi</Chip>
        </div>
      </div>
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return <button className={`lib-chip${active ? " active" : ""}`}>{children}</button>;
}

function CourseCard({ course, onOpen }: { course: Course; onOpen: () => void }) {
  return (
    <div className="lib-course-card" data-col={course.color} onClick={onOpen}>
      <div className="cover">{course.icon}</div>
      <div className="body">
        <div className="ttl" dangerouslySetInnerHTML={{ __html: course.title }} />
        <div className="meta">
          {course.teacher} · {course.lessonCount} lessons
          <span className="code">{course.code}</span>
        </div>
        <div className="prog">
          <div className="prog-fill" style={{ width: `${course.progressPct}%` }} />
        </div>
      </div>
    </div>
  );
}

function CustomLessonCard({ lesson }: { lesson: CustomLesson }) {
  return (
    <div className="lib-custom-card">
      <div className="row-1">
        <div className="ttl">{lesson.title}</div>
        <div className={`score${lesson.scorePct >= 70 ? " good" : ""}`}>{lesson.scorePct}%</div>
      </div>
      <div className="pills">
        {lesson.topics.map((t) => (
          <span key={t} className="pill-s">{t}</span>
        ))}
      </div>
      <div className="date">Generated {lesson.generatedAgo} · {lesson.cardCount} cards</div>
    </div>
  );
}

function SearchResults({ results, onOpen }: { results: Course[]; onOpen: (c: Course) => void }) {
  if (results.length === 0) {
    return <div className="lib-empty" style={{ marginTop: 12 }}><div className="ttl">No matches</div><div className="sub">Try a different topic, teacher, or code.</div></div>;
  }
  return (
    <>
      <div className="lib-sec-head"><div className="t">Results</div></div>
      {results.map((c) => (
        <CourseCard key={c.id} course={c} onOpen={() => onOpen(c)} />
      ))}
    </>
  );
}
