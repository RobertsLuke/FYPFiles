import { useState } from "react";
import "./styles.css";
import { LessonRunner } from "../../arthur/LessonRunner";
import { DeckPlayer } from "../../arthur/decks/deck/DeckPlayer";
import { useGlobalCourses, type CourseItem } from "../../hooks/useCourses";
import { useLessonList } from "../../hooks/useLessonList";
import {
  customReviews,
  activeSessions,
  invitations,
  streakDays,
  liveSession,
  lastLesson,
  lastDeck,
} from "../../data/courses";

type Pane = "courses" | "decks" | "reviews" | "sessions" | "invites";

const sideGroups: { title: string; items: { pane: Pane; label: string; count: number }[] }[] = [
  {
    title: "My work",
    items: [
      { pane: "courses", label: "Courses", count: 3 },
      { pane: "decks", label: "Decks", count: 12 },
      { pane: "reviews", label: "Custom reviews", count: 2 },
    ],
  },
  {
    title: "Live",
    items: [
      { pane: "sessions", label: "Active sessions", count: 2 },
      { pane: "invites", label: "Invitations", count: 1 },
    ],
  },
];

function CourseLessonRow({ name, order, lessonId, onOpen }: { name: string; order: number; lessonId: string; onOpen: (id: string) => void }) {
  return (
    <div className="kw-learn-lesson-row" onClick={() => onOpen(lessonId)} style={{ cursor: "pointer" }}>
      <div className="kw-learn-num">{order}</div>
      <div className="kw-learn-lname">{name}</div>
      <span />
      <div className="kw-learn-lpct">—</div>
    </div>
  );
}

function CourseCard({ course, onOpenLesson }: { course: CourseItem; onOpenLesson: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const levelLabel = course.yearGroup ? `${course.level.toUpperCase()} · Year ${course.yearGroup}` : course.level.toUpperCase();
  return (
    <div
      className={`kw-learn-course${expanded ? " kw-learn-expanded" : ""}`}
      data-col={course.color}
    >
      <div className="kw-learn-course-head" onClick={() => setExpanded(e => !e)}>
        <div className="kw-learn-ico">{course.icon}</div>
        <div className="kw-learn-course-info">
          <div className="kw-learn-name">{course.title}</div>
          <div className="kw-learn-course-meta">
            <span>{course.teacher}</span>
            <span>·</span>
            <span>{course.lessons.length} lesson{course.lessons.length !== 1 ? "s" : ""}</span>
            <span>·</span>
            <span>{levelLabel}</span>
            {course.curriculum && <><span>·</span><span>{course.curriculum.toUpperCase()}</span></>}
          </div>
        </div>
        <button className="kw-learn-chev" type="button" aria-label="Toggle">▾</button>
      </div>
      <div className="kw-learn-course-body">
        <div className="kw-learn-course-body-inner">
          {course.lessons.length > 0 ? (
            course.lessons.map(l => (
              <CourseLessonRow
                key={l.lessonId}
                name={l.displayName ?? l.lessonTitle}
                order={l.order}
                lessonId={l.lessonId}
                onOpen={onOpenLesson}
              />
            ))
          ) : (
            <div className="kw-learn-lesson-row" style={{ opacity: 0.5 }}>
              <div className="kw-learn-lname">No lessons added yet</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Learn() {
  const [pane, setPane] = useState<Pane>("courses");
  const [courseFilter, setCourseFilter] = useState<string | undefined>(undefined);
  const [deckFilter, setDeckFilter] = useState("All");
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [activeDeck, setActiveDeck] = useState<string | null>(null);

  const { courses, loading: coursesLoading } = useGlobalCourses(
    courseFilter ? { subject: courseFilter } : undefined
  );
  const { lessons: allLessons } = useLessonList();

  // Default lesson ID for resume cards
  const defaultLessonId = courses[0]?.lessons[0]?.lessonId;

  const openLesson = (lessonId: string) => setActiveLesson(lessonId);
  const openDeck = (lessonId: string) => setActiveDeck(lessonId);

  if (activeLesson) {
    return <LessonRunner lessonId={activeLesson} onExit={() => setActiveLesson(null)} />;
  }
  if (activeDeck) {
    return <DeckPlayer lessonId={activeDeck} onExit={() => setActiveDeck(null)} />;
  }

  return (
    <div className="kw-learn-page">
      <div className="kw-learn-head">
        <div>
          <div className="kw-learn-head-title">Learn</div>
          <div className="kw-learn-head-sub">
            Continue what you started, work through what's due, or jump into a session. Study with friends, your class or Arthur.
          </div>
        </div>
        <div className="kw-learn-head-actions">
          <button className="kw-learn-btn kw-learn-btn-ghost">Join with code</button>
          <button className="kw-learn-btn">+ Peer session</button>
        </div>
      </div>

      <div className="kw-learn-resume-strip">
        <div className="kw-learn-streak-card" tabIndex={0}>
          <div className="kw-learn-row">
            <svg className="kw-learn-flame" viewBox="0 0 24 24" aria-hidden="true">
              <path className="kw-learn-top" d="M12 2c1 4 6 6 6 11a6 6 0 1 1-12 0c0-3 2-5 4-7" />
              <path className="kw-learn-core" d="M12 9c.5 2 3 3 3 6a3 3 0 0 1-6 0c0-1.5 1-2.5 2-3.5" />
            </svg>
            <span className="kw-learn-num">{streakDays}</span>
          </div>
          <div className="kw-learn-lbl">Day streak</div>
        </div>

        <div className="kw-learn-live-card" tabIndex={0}>
          <div className="kw-learn-ico">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 2 4 14h6l-2 8 8-12h-6z" />
            </svg>
          </div>
          <div className="kw-learn-info">
            <div className="kw-learn-row"><span className="kw-learn-live-dot" />Live · {liveSession.subject}</div>
            <div className="kw-learn-ttl">{liveSession.title}</div>
            <div className="kw-learn-meta">{liveSession.meta}</div>
          </div>
          <button className="kw-learn-join">Join</button>
        </div>

        <div className="kw-learn-resume-card kw-learn-lesson" tabIndex={0} onClick={() => { if (defaultLessonId) openLesson(defaultLessonId); }} style={{ cursor: "pointer" }}>
          <div className="kw-learn-ico">{lastLesson.icon}</div>
          <div className="kw-learn-info">
            <div className="kw-learn-eyebrow">{lastLesson.eyebrow}</div>
            <div className="kw-learn-ttl">{lastLesson.title}</div>
            <div className="kw-learn-meta">{lastLesson.meta}</div>
          </div>
          <div className="kw-learn-play">▶</div>
        </div>

        <div className="kw-learn-resume-card kw-learn-deck" tabIndex={0} onClick={() => { if (defaultLessonId) openDeck(defaultLessonId); }} style={{ cursor: "pointer" }}>
          <div className="kw-learn-ico">{lastDeck.icon}</div>
          <div className="kw-learn-info">
            <div className="kw-learn-eyebrow">{lastDeck.eyebrow}</div>
            <div className="kw-learn-ttl">{lastDeck.title}</div>
            <div className="kw-learn-meta">{lastDeck.meta}</div>
          </div>
          <div className="kw-learn-play">▶</div>
        </div>
      </div>

      <div className="kw-learn-layout">
        <aside className="kw-learn-side">
          {sideGroups.map(g => (
            <div key={g.title}>
              <div className="kw-learn-group-title">{g.title}</div>
              {g.items.map(it => (
                <button
                  key={it.pane}
                  className={pane === it.pane ? "kw-learn-active" : ""}
                  onClick={() => setPane(it.pane)}
                >
                  {it.label} <span className="kw-learn-count">{it.count}</span>
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div>
          {pane === "courses" && (
            <div>
              <div className="kw-learn-filter-row">
                {[undefined, "bio", "cs", "maths"].map(f => (
                  <button
                    key={f ?? "all"}
                    className={`kw-learn-filter-chip${courseFilter === f ? " kw-learn-active" : ""}`}
                    onClick={() => setCourseFilter(f)}
                  >
                    {f ? f.charAt(0).toUpperCase() + f.slice(1) : "All subjects"}
                  </button>
                ))}
              </div>
              <div className="kw-learn-sec">
                <span>Your courses</span>
                <span className="kw-learn-link">Sort: recent activity</span>
              </div>
              {coursesLoading ? (
                <div style={{ padding: "20px", color: "var(--fg-muted)" }}>Loading courses...</div>
              ) : courses.length === 0 ? (
                <div style={{ padding: "20px", color: "var(--fg-muted)" }}>No courses found.</div>
              ) : (
                <div className="kw-learn-course-list">
                  {courses.map(c => <CourseCard key={c.id} course={c} onOpenLesson={openLesson} />)}
                </div>
              )}
            </div>
          )}

          {pane === "decks" && (
            <div>
              <div className="kw-learn-filter-row">
                {["All", "Recent", "Due", "Mastered"].map(c => (
                  <button
                    key={c}
                    className={`kw-learn-filter-chip${deckFilter === c ? " kw-learn-active" : ""}`}
                    onClick={() => setDeckFilter(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="kw-learn-sec">
                <span>Your decks</span>
                <span className="kw-learn-link">Sort: recent</span>
              </div>
              <div className="kw-learn-deck-grid">
                {allLessons.map(l => {
                  const subjectIcons: Record<string, string> = { bio: "🧬", cs: "🐍", maths: "📐", phys: "⚛️", chem: "🧪" };
                  return (
                  <div className="kw-learn-dk-card" data-col={l.subject} key={l.id} onClick={() => openDeck(l.id)} style={{ cursor: "pointer" }}>
                    <div className="kw-learn-cover">{subjectIcons[l.subject] ?? "📖"}</div>
                    <div>
                      <div className="kw-learn-dk-ttl">{l.title}</div>
                      <div className="kw-learn-dk-meta">{l.subject} · {l.lessonType}</div>
                      <div className="kw-learn-prog">
                        <div className="kw-learn-prog-fill" style={{ width: "0%" }} />
                      </div>
                    </div>
                    <div className="kw-learn-dk-pct">—</div>
                  </div>
                  );
                })}
              </div>
            </div>
          )}

          {pane === "reviews" && (
            <div>
              <div className="kw-learn-sec">
                <span>Reviews built for your weak spots</span>
                <span className="kw-learn-link">+ Generate new</span>
              </div>
              <div className="kw-learn-review-list">
                {customReviews.map(r => (
                  <div className="kw-learn-rv-card" key={r.id}>
                    <div className="kw-learn-rv-row">
                      <div className="kw-learn-rv-ttl">{r.title}</div>
                      <div className={`kw-learn-rv-score${r.good ? " kw-learn-good" : ""}`}>{r.score}%</div>
                    </div>
                    <div className="kw-learn-rv-pills">
                      {r.topics.map(t => <span className="kw-learn-rv-pill" key={t}>{t}</span>)}
                    </div>
                    <div className="kw-learn-rv-meta">{r.meta}</div>
                  </div>
                ))}
                <div className="kw-learn-rv-empty">
                  <div className="kw-learn-rv-t">Want a fresh review?</div>
                  <div className="kw-learn-rv-s">
                    We can build a new focused deck from your weakest topics across all your courses.
                  </div>
                  <button className="kw-learn-rv-cta">+ Generate now</button>
                </div>
              </div>
            </div>
          )}

          {pane === "sessions" && (
            <div>
              <div className="kw-learn-sec">
                <span>Sessions running now</span>
                <span className="kw-learn-link">+ Start peer session</span>
              </div>
              <div className="kw-learn-session-list">
                {activeSessions.map(s => (
                  <div className="kw-learn-ss-card kw-learn-live" key={s.id}>
                    <div className="kw-learn-ss-tag">Live now</div>
                    <div className="kw-learn-ss-row">
                      <div className="kw-learn-ss-ico" data-col={s.col}>{s.icon}</div>
                      <div className="kw-learn-ss-info">
                        <div className="kw-learn-ss-ttl">{s.title}</div>
                        <div className="kw-learn-ss-meta">{s.meta}</div>
                      </div>
                      <div className="kw-learn-ss-stack">
                        {s.avatars.map((a, i) => (
                          <span key={i} className={`kw-learn-${a.cls}`}>{a.label}</span>
                        ))}
                      </div>
                      <button className="kw-learn-ss-join">Join</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pane === "invites" && (
            <div>
              <div className="kw-learn-sec"><span>Waiting for your reply</span></div>
              <div className="kw-learn-invite-list">
                {invitations.map(inv => (
                  <div className="kw-learn-inv-card" key={inv.id}>
                    <div className="kw-learn-inv-row">
                      <div
                        className="kw-learn-inv-ico"
                        style={{
                          background: `color-mix(in srgb, ${inv.tintHex} 22%, transparent)`,
                          color: inv.tintHex,
                        }}
                      >
                        {inv.icon}
                      </div>
                      <div className="kw-learn-inv-info">
                        <div className="kw-learn-inv-ttl">
                          {inv.leadIn} <b>{inv.target}</b>
                        </div>
                        <div className="kw-learn-inv-meta">{inv.meta}</div>
                      </div>
                      <div className="kw-learn-inv-actions">
                        <button className="kw-learn-inv-decline">Decline</button>
                        <button className="kw-learn-inv-accept">Accept</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="kw-learn-inv-empty-note">
                When teachers or friends invite you to live or peer sessions, they'll appear here too.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
