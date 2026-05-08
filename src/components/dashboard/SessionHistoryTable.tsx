import type { SessionSummary } from "../../hooks/useDashboard";

interface SessionHistoryTableProps {
  sessions: SessionSummary[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function SessionHistoryTable({ sessions, selectedId, onSelect }: SessionHistoryTableProps) {
  if (sessions.length === 0) {
    return (
      <section className="db-card">
        <h3 className="db-card-title">Session History</h3>
        <p className="db-empty">No completed sessions yet.</p>
      </section>
    );
  }

  return (
    <section className="db-card">
      <h3 className="db-card-title">Session History</h3>
      <table className="db-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Duration</th>
            <th>Score</th>
            <th>Signal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((s) => (
            <tr
              key={s.sessionId}
              className={`clickable ${selectedId === s.sessionId ? "selected" : ""}`}
              onClick={() => onSelect(s.sessionId)}
            >
              <td>{formatDate(s.startedAt)}</td>
              <td>{s.durationMinutes}m</td>
              <td>
                <div className="score-pill">
                  <span>{s.conceptsProven.length}/{s.conceptsTotal}</span>
                  <div className="progress-bar-track" style={{ width: 48, height: 6 }}>
                    <div
                      className={`progress-bar-fill ${s.scorePercent >= 75 ? "success" : s.scorePercent >= 40 ? "" : "error"}`}
                      style={{ width: `${s.scorePercent}%` }}
                    />
                  </div>
                </div>
              </td>
              <td style={{ textTransform: "capitalize" }}>{s.dominantSignal ?? "—"}</td>
              <td>{s.endedAt ? "Completed" : "In Progress"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
