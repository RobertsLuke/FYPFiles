import { useEffect, useRef, useState } from "react";
import { Icon } from "../../components/ui/Icon";
import "./Home.css";

export interface HomeProps {
  /** Fired when a resume/continue action happens — app hands off to chat. */
  onResumeLesson?: (lessonPath: string) => void;
  /** Fired when a "Join live" item is tapped. */
  onJoinLive?: () => void;
  /** Fired when a generic "Open" tap should route into Library. */
  onBrowseLibrary?: () => void;
}

// ── Islands ─────────────────────────────────────────────────────────────────
interface Island {
  kind: "resume" | "recommend" | "latest";
  eyebrow: string;
  title: string;
  meta: { label: string; value: string }[];
  ctaLabel: string;
  lessonPath?: string;
}

const ISLANDS: Island[] = [
  {
    kind: "resume",
    eyebrow: "Resume",
    title: "Microscopy\ntechniques",
    meta: [
      { label: "📖", value: "Biology" },
      { label: "", value: "5 / 12 cards" },
    ],
    ctaLabel: "Continue ▶",
    lessonPath: "/data/microscopy.yaml",
  },
  {
    kind: "recommend",
    eyebrow: "Recommended",
    title: "Python\nbasics",
    meta: [
      { label: "🐍", value: "Computer science" },
      { label: "", value: "3 / 10 cards" },
    ],
    ctaLabel: "Start lesson ▶",
    lessonPath: "/data/python-basics.yaml",
  },
  {
    kind: "latest",
    eyebrow: "Latest",
    title: "Functions\n& loops",
    meta: [
      { label: "🐍", value: "Computer science" },
      { label: "", value: "added 2 days ago" },
    ],
    ctaLabel: "Open ▶",
    lessonPath: "/data/python-functions-loops.yaml",
  },
];

// ── Component ───────────────────────────────────────────────────────────────
export function Home({ onResumeLesson, onJoinLive, onBrowseLibrary }: HomeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % ISLANDS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${active * 100}%)`;
    }
  }, [active]);

  const onIslandCta = (island: Island) => {
    if (island.lessonPath) onResumeLesson?.(island.lessonPath);
  };

  return (
    <div className="kasm-home">
      {/* Carousel */}
      <div className="kasm-island">
        <div className="kasm-island-track" ref={trackRef}>
          {ISLANDS.map((i, idx) => (
            <div key={idx} className={`kasm-island-card kasm-island-${i.kind}`}>
              <div>
                <div className="kasm-island-eyebrow">{i.eyebrow}</div>
                <div className="kasm-island-title">{i.title.split("\n").map((p, k) => <span key={k}>{p}<br/></span>)}</div>
                <div className="kasm-island-meta">
                  {i.meta.map((m, k) => (
                    <span key={k}>{m.label ? `${m.label} ` : ""}{m.value}</span>
                  ))}
                </div>
              </div>
              <button className="kasm-island-btn" onClick={() => onIslandCta(i)}>{i.ctaLabel}</button>
            </div>
          ))}
        </div>
      </div>
      <div className="kasm-dots">
        {ISLANDS.map((_, i) => (
          <span key={i} className={`kasm-dot${i === active ? " on" : ""}`} />
        ))}
      </div>

      {/* Stats strip */}
      <div className="kasm-stats">
        <div className="kasm-stat">
          <div className="row">
            <Icon name="calendar" size={16} className="kasm-stat-ico" />
            <div className="v">68%</div>
          </div>
          <div className="l">Week</div>
        </div>
        <div className="kasm-stat">
          <div className="row">
            <Icon name="flame.fill" size={16} className="kasm-stat-ico kasm-flame" />
            <div className="v">12</div>
          </div>
          <div className="l">Streak</div>
        </div>
        <div className="kasm-stat">
          <div className="row">
            <Icon name="clock.fill" size={16} className="kasm-stat-ico" />
            <div className="v">4</div>
          </div>
          <div className="l">Due</div>
        </div>
      </div>

      {/* Lessons */}
      <div className="kasm-sec-title">Lessons</div>
      <div className="kasm-lesson-item" onClick={() => onResumeLesson?.("/data/microscopy.yaml")}>
        <div>
          <div className="name">Microscopy techniques</div>
          <div className="meta">Biology · Chapter 1</div>
        </div>
        <div className="pct">42%</div>
      </div>
      <div className="kasm-lesson-item">
        <div>
          <div className="name">Python basics</div>
          <div className="meta">CS · complete</div>
        </div>
        <button className="kasm-pill review" onClick={() => onResumeLesson?.("/data/python-basics.yaml")}>Review</button>
      </div>
      <div className="kasm-lesson-item">
        <div>
          <div className="name">Functions &amp; loops</div>
          <div className="meta">CS · live session</div>
          <div className="up-time">Upcoming · <b>Mon 15 Apr · 10:30</b></div>
        </div>
        <button className="kasm-pill join" onClick={onJoinLive}>Join</button>
      </div>

      <div className="kasm-home-footer">
        <button className="kasm-ghost" onClick={onBrowseLibrary}>Browse library →</button>
      </div>
    </div>
  );
}
