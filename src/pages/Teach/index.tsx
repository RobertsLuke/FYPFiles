import { useState } from "react";
import "./styles.css";
import {
  liveSessions,
  teachClasses,
  upcomingSchedule,
  calendarMonth,
  calendarToday,
  calendarDays,
} from "../../data/sessions";

type Pane = "schedule" | "classes";
type SubjectFilter = "all" | "bio" | "maths" | "cs";

const DOW = ["M", "T", "W", "T", "F", "S", "S"];

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="14" height="14" rx="2" />
      <rect x="6" y="3" width="14" height="14" rx="2" opacity=".5" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M11 2 4 14h6l-2 8 8-12h-6z" />
    </svg>
  );
}

interface TeachProps {
  onNewSession?: () => void;
}

export function Teach({ onNewSession }: TeachProps) {
  const [pane, setPane] = useState<Pane>("schedule");
  const [sideActive, setSideActive] = useState<string>("all");
  const [subject, setSubject] = useState<SubjectFilter>("all");

  const live = liveSessions[0];

  const filtered = teachClasses.filter((c) => {
    if (subject === "all") return true;
    return c.color === subject;
  });

  return (
    <div className="kw-teach-root">
      <div className="kw-teach-head">
        <div>
          <div className="kw-teach-head-title">Teach</div>
          <div className="kw-teach-head-sub">Plan ahead with Schedule, or jump straight to a class.</div>
        </div>
        <div className="kw-teach-actions">
          <button className="kw-teach-btn kw-teach-btn-ghost">+ New class</button>
          <button className="kw-teach-btn kw-teach-btn-ok" onClick={onNewSession}>+ New session</button>
        </div>
      </div>

      {live && (
        <div className="kw-teach-ribbon" tabIndex={0}>
          <div className="kw-teach-ribbon-ico"><BoltIcon /></div>
          <div className="kw-teach-ribbon-info">
            <div className="kw-teach-ribbon-row">
              <span className="kw-teach-live-dot" />
              You're live now
            </div>
            <div className="kw-teach-ribbon-ttl">{live.title} · {live.subtitle}</div>
            <div className="kw-teach-ribbon-meta">
              {live.minutesIn} min in · {live.studentsPresent} / {live.studentsTotal} students
            </div>
          </div>
          <button className="kw-teach-ribbon-open">Back to session</button>
        </div>
      )}

      <div className="kw-teach-pill-wrap">
        <div className="kw-teach-pill" data-show={pane}>
          <span className="kw-teach-pill-indicator" />
          <button
            type="button"
            className={pane === "schedule" ? "kw-teach-pill-active" : ""}
            onClick={() => setPane("schedule")}
          >
            <CalendarIcon />
            Schedule
          </button>
          <button
            type="button"
            className={pane === "classes" ? "kw-teach-pill-active" : ""}
            onClick={() => setPane("classes")}
          >
            <StackIcon />
            Classes
          </button>
        </div>
      </div>

      <div className="kw-teach-slider-viewport">
        <div className="kw-teach-slider-track" data-show={pane}>
          {/* Pane 1: Schedule */}
          <div className="kw-teach-slider-pane">
            <div className="kw-teach-c-layout">
              <div className="kw-teach-cal">
                <div className="kw-teach-cal-head">
                  <div className="kw-teach-cal-month">{calendarMonth}</div>
                  <div className="kw-teach-cal-nav">
                    <button type="button">‹</button>
                    <button type="button">›</button>
                  </div>
                </div>
                <div className="kw-teach-cal-grid">
                  {DOW.map((d, i) => (
                    <div key={`dow-${i}`} className="kw-teach-cal-dow">{d}</div>
                  ))}
                  {calendarDays.map((d, i) => {
                    const cls = [
                      "kw-teach-cal-day",
                      d.muted ? "kw-teach-cal-muted" : "",
                      d.today ? "kw-teach-cal-today" : "",
                      d.hasEvent ? "kw-teach-cal-has-event" : "",
                    ].filter(Boolean).join(" ");
                    return (
                      <button type="button" key={`day-${i}`} className={cls}>{d.day}</button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="kw-teach-sec" style={{ marginTop: 0 }}>
                  <span>{calendarToday}</span>
                  <span className="kw-teach-sec-link">Open week view</span>
                </div>
                <div className="kw-teach-day-list">
                  {upcomingSchedule.map((s) => (
                    <div className="kw-teach-day" key={s.id}>
                      <div className="kw-teach-day-time">
                        {s.time}
                        <span className="kw-teach-day-when">{s.when}</span>
                      </div>
                      <div>
                        <div className="kw-teach-day-name">{s.name}</div>
                        <div className="kw-teach-day-meta">{s.meta}</div>
                      </div>
                      <button className="kw-teach-btn kw-teach-btn-ghost">Prepare</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pane 2: Classes */}
          <div className="kw-teach-slider-pane">
            <div className="kw-teach-d-layout">
              <aside className="kw-teach-side">
                <div className="kw-teach-side-title">My classes</div>
                <button
                  type="button"
                  className={sideActive === "all" ? "kw-teach-side-active" : ""}
                  onClick={() => setSideActive("all")}
                >
                  All <span className="kw-teach-side-count">{teachClasses.length}</span>
                </button>
                <button
                  type="button"
                  className={sideActive === "bio" ? "kw-teach-side-active" : ""}
                  onClick={() => setSideActive("bio")}
                >
                  Year 11 Bio <span className="kw-teach-side-count">24</span>
                </button>
                <button
                  type="button"
                  className={sideActive === "maths" ? "kw-teach-side-active" : ""}
                  onClick={() => setSideActive("maths")}
                >
                  Year 10 Maths <span className="kw-teach-side-count">28</span>
                </button>
                <button
                  type="button"
                  className={sideActive === "code" ? "kw-teach-side-active" : ""}
                  onClick={() => setSideActive("code")}
                >
                  Code club <span className="kw-teach-side-count">15</span>
                </button>
                <div className="kw-teach-side-title">Reference</div>
                <button type="button">Session history</button>
                <button type="button">Reports</button>
              </aside>
              <div>
                <div className="kw-teach-filter-row">
                  {([
                    ["all", "All subjects"],
                    ["bio", "Biology"],
                    ["maths", "Maths"],
                    ["cs", "CS"],
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`kw-teach-filter-chip${subject === key ? " kw-teach-filter-active" : ""}`}
                      onClick={() => setSubject(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {filtered.map((c) => (
                  <div className="kw-teach-class-card" data-col={c.color} key={c.id}>
                    <div className="kw-teach-class-ico">{c.icon}</div>
                    <div>
                      <div className="kw-teach-class-name">{c.name}</div>
                      <div className="kw-teach-class-meta">{c.meta}</div>
                    </div>
                    <div className="kw-teach-stack">
                      {c.avatars.map((a, i) => (
                        <span key={i} className={`kw-teach-${a.variant}`}>{a.label}</span>
                      ))}
                    </div>
                    <button className="kw-teach-class-open">Open</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
