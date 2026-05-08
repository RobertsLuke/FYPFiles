import {
  classOverview,
  studentPerformances,
  conceptDifficulties,
  recentSessions,
  classRatingDistribution,
} from "../../data/analytics";
import "./styles.css";

function StatCard({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="kw-ta-stat">
      <div className="kw-ta-stat-v">{value}</div>
      <div className="kw-ta-stat-l">{label}</div>
    </div>
  );
}

function RatingBar({ rating, count, heightPct }: { rating: number; count: number; heightPct: number }) {
  const colors = ["#ef4444", "#f59e0b", "#eab308", "#84cc16", "#19c37d"];
  return (
    <div className="kw-ta-bar-col">
      <div className="kw-ta-bar-count">{count}</div>
      <div className="kw-ta-bar-track">
        <div className="kw-ta-bar-fill" style={{ height: `${heightPct}%`, background: colors[rating - 1] }} />
      </div>
      <div className="kw-ta-bar-label">{rating}</div>
    </div>
  );
}

export function TeachingAnalysis() {
  return (
    <div className="kw-ta">
      <div className="kw-ta-head">
        <div className="kw-ta-head-title">Teaching Analysis</div>
        <div className="kw-ta-head-sub">
          Performance overview for Programming Essentials in Python
        </div>
      </div>

      {/* Overview stats */}
      <div className="kw-ta-stats">
        <StatCard value={classOverview.totalStudents} label="Students" />
        <StatCard value={`${classOverview.avgMastery}%`} label="Avg mastery" />
        <StatCard value={classOverview.sessionsThisWeek} label="Sessions this week" />
        <StatCard value={classOverview.avgSessionRating.toFixed(1)} label="Avg rating" />
      </div>

      {/* Concept difficulty — the key insight */}
      <div className="kw-ta-section">
        <h2>Concept Difficulty</h2>
        <p className="kw-ta-hint">Concepts with low average ratings across students need more support.</p>
        <div className="kw-ta-concept-grid">
          {conceptDifficulties.map((c) => {
            const isHard = c.avgRating < 3;
            return (
              <div key={c.concept} className={`kw-ta-concept-card ${isHard ? "kw-ta-hard" : ""}`}>
                <div className="kw-ta-concept-name">{c.concept}</div>
                <div className="kw-ta-concept-row">
                  <div className="kw-ta-concept-rating">
                    <span className="kw-ta-concept-num">{c.avgRating.toFixed(1)}</span>
                    <span className="kw-ta-concept-lbl">avg rating</span>
                  </div>
                  <div className="kw-ta-concept-pass">
                    <span className="kw-ta-concept-num">{c.passRate}%</span>
                    <span className="kw-ta-concept-lbl">pass rate</span>
                  </div>
                </div>
                <div className="kw-ta-concept-bar">
                  <div className="kw-ta-concept-bar-fill" style={{ width: `${c.passRate}%`, background: isHard ? "#ef4444" : "#19c37d" }} />
                </div>
                {isHard && <div className="kw-ta-concept-flag">Needs attention</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Class rating distribution */}
      <div className="kw-ta-section">
        <h2>Class Rating Distribution</h2>
        <p className="kw-ta-hint">How students rate their own performance across all deck cards.</p>
        <div className="kw-ta-bars">
          {classRatingDistribution.map((b) => (
            <RatingBar key={b.rating} rating={b.rating} count={b.count} heightPct={b.heightPct} />
          ))}
        </div>
        <div className="kw-ta-bar-labels">
          <span>No clue</span>
          <span>Hard</span>
          <span>Okay</span>
          <span>Good</span>
          <span>Easy</span>
        </div>
      </div>

      {/* Student performance table */}
      <div className="kw-ta-section">
        <h2>Student Performance</h2>
        <div className="kw-ta-table-wrap">
          <table className="kw-ta-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Sessions</th>
                <th>Avg rating</th>
                <th>Mastery</th>
                <th>Weakest area</th>
              </tr>
            </thead>
            <tbody>
              {studentPerformances.map((s) => {
                const masteryPct = Math.round((s.conceptsMastered / s.conceptsTotal) * 100);
                const isStruggling = s.avgRating < 3;
                return (
                  <tr key={s.name} className={isStruggling ? "kw-ta-struggling" : ""}>
                    <td>
                      <div className="kw-ta-student">
                        <span className="kw-ta-avatar">{s.avatar}</span>
                        <span>{s.name}</span>
                      </div>
                    </td>
                    <td>{s.sessionsCompleted}</td>
                    <td>
                      <span className={`kw-ta-rating-badge ${isStruggling ? "kw-ta-low" : ""}`}>
                        {s.avgRating.toFixed(1)}
                      </span>
                    </td>
                    <td>
                      <div className="kw-ta-mastery">
                        <div className="kw-ta-mastery-bar">
                          <div className="kw-ta-mastery-fill" style={{ width: `${masteryPct}%` }} />
                        </div>
                        <span>{s.conceptsMastered}/{s.conceptsTotal}</span>
                      </div>
                    </td>
                    <td>
                      <span className={s.weakestConcept === "—" ? "kw-ta-none" : "kw-ta-weak"}>
                        {s.weakestConcept}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent sessions */}
      <div className="kw-ta-section">
        <h2>Recent Sessions</h2>
        <div className="kw-ta-sessions">
          {recentSessions.map((s, i) => (
            <div key={i} className="kw-ta-session-card">
              <div className="kw-ta-session-date">{s.date}</div>
              <div className="kw-ta-session-title">{s.lessonTitle}</div>
              <div className="kw-ta-session-meta">
                <span>{s.studentCount} students</span>
                <span>·</span>
                <span>{s.completionRate}% completion</span>
                <span>·</span>
                <span>Avg {s.avgRating.toFixed(1)}</span>
              </div>
              <div className="kw-ta-session-hard">
                Hardest card: <code>{s.hardestCard}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
