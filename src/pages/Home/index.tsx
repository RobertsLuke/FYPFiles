import "./styles.css";
import { useAuth } from "../../contexts/AuthContext";
import {
  ACTIVITY_ITEMS,
  AI_INSIGHT,
  HOME_STATS,
  LIVE_TILE,
  RESUME,
  STREAK,
  SUB_GREETING,
  type ActivityItem,
} from "../../data/activity";

function greetingPrefix(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning,";
  if (h < 18) return "Good afternoon,";
  return "Good evening,";
}

function FlameIcon() {
  return (
    <svg className="kw-home-flame" viewBox="0 0 24 24" aria-hidden="true">
      <path className="kw-home-flame-top" d="M12 2c1 4 6 6 6 11a6 6 0 1 1-12 0c0-3 2-5 4-7" />
      <path className="kw-home-flame-core" d="M12 9c.5 2 3 3 3 6a3 3 0 0 1-6 0c0-1.5 1-2.5 2-3.5" />
    </svg>
  );
}

function StreakCard() {
  return (
    <div className="kw-home-streak-card">
      <div className="kw-home-streak-row">
        <FlameIcon />
        <span className="kw-home-streak-num">{STREAK.days}</span>
      </div>
      <div className="kw-home-streak-lbl">{STREAK.label}</div>
    </div>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  const cls =
    item.kind === "note"
      ? "kw-home-act-item kw-home-act-note"
      : `kw-home-act-item kw-home-act-r${item.rating}`;
  const badge = item.kind === "note" ? "✉" : String(item.rating);
  return (
    <div className={cls}>
      <div className="kw-home-act-badge">{badge}</div>
      <div className="kw-home-act-body">
        <div className="kw-home-act-ttl">{item.title}</div>
        <div className="kw-home-act-meta">{item.meta}</div>
      </div>
      <div className="kw-home-act-when">{item.when}</div>
    </div>
  );
}

export function Home() {
  const { profile } = useAuth();
  const firstName = (profile?.name ?? "User").split(" ")[0];
  return (
    <div className="kw-home-root">
      <div className="kw-home-header">
        <div>
          <div className="kw-home-greeting">
            <span className="kw-home-greeting-muted">{greetingPrefix()}</span> {firstName}.
          </div>
          <div className="kw-home-sub-greet">{SUB_GREETING}</div>
        </div>
        <StreakCard />
      </div>

      <div className="kw-home-resume-hero">
        <div className="kw-home-resume-info">
          <div className="kw-home-resume-eyebrow">{RESUME.eyebrow}</div>
          <div className="kw-home-resume-ttl">{RESUME.title}</div>
          <div className="kw-home-resume-meta">{RESUME.meta}</div>
          <div className="kw-home-resume-actions">
            <button className="kw-home-btn-primary" type="button">▶ Continue</button>
            <button className="kw-home-btn-ghost" type="button">View course</button>
          </div>
        </div>
        <div className="kw-home-resume-emoji">{RESUME.emoji}</div>
      </div>

      <div className="kw-home-grid">
        <div>
          <div className="kw-home-sec kw-home-sec-first">
            <span>Recent activity</span>
            <span className="kw-home-sec-link">Open Analyse</span>
          </div>
          <div className="kw-home-activity-list">
            {ACTIVITY_ITEMS.map((item) => (
              <ActivityRow key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div>
          <div className="kw-home-sec kw-home-sec-first">
            <span>Live now</span>
          </div>
          <div className="kw-home-live-tile">
            <div className="kw-home-live-ico">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2 4 14h6l-2 8 8-12h-6z" />
              </svg>
            </div>
            <div className="kw-home-live-info">
              <div className="kw-home-live-row">
                <span className="kw-home-live-dot" />
                Live
              </div>
              <div className="kw-home-live-ttl">{LIVE_TILE.title}</div>
              <div className="kw-home-live-meta">
                {LIVE_TILE.host} · {LIVE_TILE.attending} in
              </div>
            </div>
            <button className="kw-home-live-join" type="button">Join</button>
          </div>

          <div className="kw-home-sec">
            <span>Today's stats</span>
          </div>
          <div className="kw-home-stat-strip">
            {HOME_STATS.map((s) => (
              <div className="kw-home-stat" key={s.label}>
                <div className="kw-home-stat-v">{s.value}</div>
                <div className="kw-home-stat-l">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="kw-home-sec">
            <span>AI insight</span>
          </div>
          <div className="kw-home-ai-card">
            <div className="kw-home-ai-ico">✨</div>
            <div className="kw-home-ai-info">
              <div className="kw-home-ai-tag">Heads up</div>
              <div className="kw-home-ai-ttl">{AI_INSIGHT}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
