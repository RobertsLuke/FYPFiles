import type { SessionProgress } from "../../core/session-progress";
import { ProgressBar } from "./ProgressBar";

interface LiveSessionPanelProps {
  sessionProgress: SessionProgress;
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

function formatState(state: string): string {
  return state
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function LiveSessionPanel({ sessionProgress }: LiveSessionPanelProps) {
  const {
    conceptsProven,
    conceptsTotal,
    progressFraction,
    nodeProgress,
    sessionDurationMs,
    averageResponseTimeMs,
    languageSignalCounts,
    currentState,
  } = sessionProgress;

  const signalTotal = Object.values(languageSignalCounts).reduce((a, b) => a + b, 0);

  return (
    <section className="db-card">
      <div className="live-badge">
        <span className="live-dot" />
        Session In Progress
      </div>

      <div className="live-progress-header">
        <span>Overall Progress</span>
        <span>{conceptsProven} / {conceptsTotal} concepts ({Math.round(progressFraction * 100)}%)</span>
      </div>
      <ProgressBar value={progressFraction} variant="success" />

      <div className="node-progress-list">
        {nodeProgress.map((np) => (
          <div key={np.nodeId} className="node-progress-item">
            <div className="node-progress-label">
              <span>{np.nodeTitle}</span>
              <span>{Math.round(np.progress * 100)}%</span>
            </div>
            <ProgressBar value={np.progress} />
          </div>
        ))}
      </div>

      <div className="db-metrics" style={{ marginTop: 16 }}>
        <div className="db-metric">
          <span className="db-metric-value">{formatState(currentState)}</span>
          <span className="db-metric-label">Current State</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">{formatDuration(sessionDurationMs)}</span>
          <span className="db-metric-label">Duration</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">
            {averageResponseTimeMs > 0 ? `${(averageResponseTimeMs / 1000).toFixed(1)}s` : "—"}
          </span>
          <span className="db-metric-label">Avg Response</span>
        </div>
      </div>

      <div className="signal-grid" style={{ marginTop: 16 }}>
        {Object.entries(languageSignalCounts).map(([signal, count]) => (
          <div key={signal} className="signal-item">
            <span className="signal-label">{signal}</span>
            <span className="signal-count">{count}</span>
            <span className="signal-pct">
              {signalTotal > 0 ? `${Math.round((count / signalTotal) * 100)}%` : "—"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
