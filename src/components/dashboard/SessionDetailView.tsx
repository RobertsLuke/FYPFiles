import type { SessionSummary, ConceptInfo } from "../../hooks/useDashboard";
import { ConceptTimeline } from "./MarkTimeline";

interface SessionDetailViewProps {
  session: SessionSummary;
  conceptMap: Map<string, ConceptInfo>;
  onBack: () => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export function SessionDetailView({ session, conceptMap, onBack }: SessionDetailViewProps) {
  const signalTotal = Object.values(session.languageSignalCounts).reduce((a, b) => a + b, 0);

  return (
    <section className="db-card">
      <button className="db-back-btn" onClick={onBack}>
        ← Back to history
      </button>

      <div className="db-detail-header">
        <h3 className="db-detail-title">
          Session {formatDate(session.startedAt)}
        </h3>
        <p className="db-detail-sub">
          {session.endedAt ? "Completed" : "In Progress"}
          {session.endedAt && ` · ${session.durationMinutes}m`}
        </p>
      </div>

      <div className="db-metrics">
        <div className="db-metric">
          <span className="db-metric-value">
            {session.conceptsProven.length}/{session.conceptsTotal}
          </span>
          <span className="db-metric-label">Concepts Proven</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">{session.scorePercent}%</span>
          <span className="db-metric-label">Score</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">{session.totalAttempts}</span>
          <span className="db-metric-label">Attempts</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">
            {session.averageResponseTimeMs > 0
              ? `${(session.averageResponseTimeMs / 1000).toFixed(1)}s`
              : "—"}
          </span>
          <span className="db-metric-label">Avg Response</span>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <span className="db-metric-label" style={{ display: "block", marginBottom: 8 }}>
          Language Signals
        </span>
        <div className="signal-grid">
          {Object.entries(session.languageSignalCounts).map(([signal, count]) => (
            <div key={signal} className="signal-item">
              <span className="signal-label">{signal}</span>
              <span className="signal-count">{count}</span>
              <span className="signal-pct">
                {signalTotal > 0 ? `${Math.round((count / signalTotal) * 100)}%` : "—"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <span className="db-metric-label" style={{ display: "block", marginBottom: 8 }}>
          Concept Timeline
        </span>
        <ConceptTimeline
          conceptTimeline={session.conceptTimeline}
          conceptMap={conceptMap}
          startedAt={session.startedAt}
        />
      </div>
    </section>
  );
}
