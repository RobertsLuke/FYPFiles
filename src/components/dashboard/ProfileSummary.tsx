import type { StudentProfile } from "../../core/context";
import { ProgressBar } from "./ProgressBar";

interface ProfileSummaryProps {
  profile: StudentProfile | null;
}

export function ProfileSummary({ profile }: ProfileSummaryProps) {
  if (!profile) {
    return (
      <section className="db-card">
        <h3 className="db-card-title">Student Profile</h3>
        <p className="db-empty">Complete a session to see your profile here.</p>
      </section>
    );
  }

  const masteryEntries = Object.entries(profile.overallMastery);

  return (
    <section className="db-card">
      <h3 className="db-card-title">Student Profile</h3>
      <div className="db-metrics">
        <div className="db-metric">
          <span className="db-metric-value">{profile.sessionCount}</span>
          <span className="db-metric-label">Sessions</span>
        </div>
        <div className="db-metric">
          <span className="db-metric-value">
            {profile.chunkingPreference ?? "Auto"}
          </span>
          <span className="db-metric-label">Chunk Size</span>
        </div>
      </div>

      {masteryEntries.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <span className="db-metric-label">Mastery by Lesson</span>
          {masteryEntries.map(([lessonId, mastery]) => (
            <div key={lessonId} className="mastery-item">
              <div className="mastery-label">
                <span>{lessonId}</span>
                <span>{Math.round(mastery * 100)}%</span>
              </div>
              <ProgressBar
                value={mastery}
                variant={mastery >= 0.75 ? "success" : mastery >= 0.4 ? "default" : "warning"}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
