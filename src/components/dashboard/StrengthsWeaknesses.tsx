import type { StrengthWeaknessReport } from "../../hooks/useDashboard";
import { ProgressBar } from "./ProgressBar";

interface StrengthsWeaknessesProps {
  report: StrengthWeaknessReport;
}

export function StrengthsWeaknesses({ report }: StrengthsWeaknessesProps) {
  const hasData = report.strengths.length > 0 || report.weaknesses.length > 0;

  return (
    <section className="db-card">
      <h3 className="db-card-title">Strengths &amp; Weaknesses</h3>

      {!hasData && (
        <p className="db-empty">Complete a session to see your strengths and weaknesses.</p>
      )}

      {report.strengths.length > 0 && (
        <div className="sw-section">
          <h4 className="sw-heading strengths">Strengths</h4>
          {report.strengths.map((f) => (
            <div key={f.conceptId} className="sw-item">
              <div className="sw-item-detail">
                <div className="sw-item-mark">{f.conceptDetail}</div>
                <div className="sw-item-context">{f.nodeTitle}</div>
              </div>
              <div className="sw-item-rate">
                <ProgressBar value={f.earnRate} variant="success" />
                <span className="sw-item-rate-text">
                  {f.sessionsEarned}/{f.sessionsAttempted} sessions
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {report.weaknesses.length > 0 && (
        <div className="sw-section">
          <h4 className="sw-heading weaknesses">Weaknesses</h4>
          {report.weaknesses.map((f) => (
            <div key={f.conceptId} className="sw-item">
              <div className="sw-item-detail">
                <div className="sw-item-mark">{f.conceptDetail}</div>
                <div className="sw-item-context">{f.nodeTitle}</div>
              </div>
              <div className="sw-item-rate">
                <ProgressBar value={f.earnRate} variant="error" />
                <span className="sw-item-rate-text">
                  {f.sessionsEarned}/{f.sessionsAttempted} sessions
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
