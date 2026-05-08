import { useState, type CSSProperties } from "react";
import {
  personalStats,
  aiInsight,
  heatmap,
  heatmapMonths,
  heatmapWeekdays,
  heatmapTotalSessions,
  subjectMastery,
  strongestTopics,
  needsWorkTopics,
  ratingDistribution,
  headline,
  type TopicRow,
} from "../../data/analytics";
import "./styles.css";

type RingStyle = CSSProperties & { ["--pct"]?: number };

function TopicItem({ t }: { t: TopicRow }) {
  const style: RingStyle = { ["--pct"]: t.pct };
  return (
    <div className="kw-analyse-topic-row" data-col={t.col} style={style}>
      <div className="kw-analyse-sdot" />
      <div className="kw-analyse-topic-info">
        <div className="kw-analyse-topic-name">{t.name}</div>
        <div className="kw-analyse-topic-meta">{t.subject}</div>
      </div>
      <div className="kw-analyse-ring" data-pct={String(t.pct)} />
    </div>
  );
}

export function Analyse() {
  const [context, setContext] = useState<"me" | "classes">("me");

  return (
    <div className="kw-analyse-page">
      <div className="kw-analyse-head">
        <div>
          <div className="kw-analyse-title">Analyse</div>
          <div className="kw-analyse-sub">How you're doing — and what's worth doing next.</div>
        </div>
        <div className="kw-analyse-actions">
          <button className="kw-analyse-btn kw-analyse-btn-ghost">Export</button>
        </div>
      </div>

      <div className="kw-analyse-headline">
        {headline.prefix}
        <span className="kw-analyse-headline-accent">{headline.accent}</span>
        {headline.suffix}
      </div>

      <div className="kw-analyse-context-toggle">
        <button
          className={context === "me" ? "kw-analyse-active" : ""}
          onClick={() => setContext("me")}
        >
          My performance
        </button>
        <button
          className={context === "classes" ? "kw-analyse-active" : ""}
          onClick={() => setContext("classes")}
        >
          My classes
        </button>
      </div>

      <div className="kw-analyse-stat-strip">
        {personalStats.map((s) => (
          <div className="kw-analyse-stat" key={s.label}>
            <div className="kw-analyse-stat-v">{s.value}</div>
            <div className="kw-analyse-stat-l">{s.label}</div>
            <div
              className={`kw-analyse-stat-delta kw-analyse-stat-delta-${s.direction}`}
            >
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="kw-analyse-ai-card">
        <div className="kw-analyse-ai-ico">✨</div>
        <div className="kw-analyse-ai-info">
          <div className="kw-analyse-ai-tag">{aiInsight.tag}</div>
          <div className="kw-analyse-ai-ttl">{aiInsight.title}</div>
          <div className="kw-analyse-ai-meta">{aiInsight.meta}</div>
        </div>
        <button className="kw-analyse-ai-action">{aiInsight.cta}</button>
      </div>

      <div className="kw-analyse-grid">
        <div>
          <div className="kw-analyse-heatmap">
            <div className="kw-analyse-heatmap-head">
              <div className="kw-analyse-heatmap-t">Activity · 4 months</div>
              <div className="kw-analyse-heatmap-r">
                <b>{heatmapTotalSessions}</b> sessions
              </div>
            </div>
            <div className="kw-analyse-heatmap-months">
              <span className="kw-analyse-lead" />
              {heatmapMonths.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <div className="kw-analyse-heatmap-grid">
              {heatmapWeekdays.map((wd, i) => (
                <div className="kw-analyse-wd" key={`wd-${i}`}>
                  {wd}
                </div>
              ))}
              {heatmap.map((c, i) => (
                <div
                  key={`c-${i}`}
                  className="kw-analyse-cell"
                  {...(c.level > 0 ? { "data-l": String(c.level) } : {})}
                />
              ))}
            </div>
          </div>

          <div className="kw-analyse-sec">
            <span>Mastery by subject</span>
          </div>
          {subjectMastery.map((s) => (
            <div className="kw-analyse-subj-bar" key={s.name}>
              <div className="kw-analyse-subj-bar-n">{s.name}</div>
              <div className="kw-analyse-subj-bar-bar">
                <div
                  className="kw-analyse-subj-bar-fill"
                  style={{ width: `${s.pct}%`, background: s.color }}
                />
              </div>
              <div className="kw-analyse-subj-bar-v">{s.pct}%</div>
            </div>
          ))}
        </div>

        <div>
          <div className="kw-analyse-sec kw-analyse-sec-first">
            <span>Strongest topics</span>
          </div>
          {strongestTopics.map((t) => (
            <TopicItem key={t.name} t={t} />
          ))}

          <div className="kw-analyse-sec">
            <span>Needs work</span>
          </div>
          {needsWorkTopics.map((t) => (
            <TopicItem key={t.name} t={t} />
          ))}

          <div className="kw-analyse-sec">
            <span>Rating distribution · this week</span>
          </div>
          <div className="kw-analyse-rate-dist">
            {ratingDistribution.map((r) => (
              <div
                className="kw-analyse-rate-b"
                data-r={String(r.rating)}
                key={r.rating}
              >
                <div className="kw-analyse-bar-v">
                  <div
                    className="kw-analyse-bar-v-fill"
                    style={{ height: `${r.heightPct}%` }}
                  />
                </div>
                <div className="kw-analyse-rate-n">{r.rating}</div>
                <div className="kw-analyse-rate-v">{r.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
