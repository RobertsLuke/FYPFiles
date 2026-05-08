import { useState } from "react";
import type { SessionProgress } from "../../core/session-progress";
import { useDashboard } from "../../hooks/useDashboard";
import { LiveSessionPanel } from "./LiveSessionPanel";
import { ProfileSummary } from "./ProfileSummary";
import { StrengthsWeaknesses } from "./StrengthsWeaknesses";
import { SessionHistoryTable } from "./SessionHistoryTable";
import { SessionDetailView } from "./SessionDetailView";

interface DashboardProps {
  sessionProgress: SessionProgress | null;
}

export function Dashboard({ sessionProgress }: DashboardProps) {
  const { profile, sessionSummaries, isLoading, conceptMap, report } = useDashboard();
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <p className="db-empty">Loading dashboard...</p>
      </div>
    );
  }

  const selectedSession = selectedSessionId
    ? sessionSummaries.find((s) => s.sessionId === selectedSessionId) ?? null
    : null;

  return (
    <div className="dashboard-container">
      {sessionProgress && (
        <LiveSessionPanel sessionProgress={sessionProgress} />
      )}

      <ProfileSummary profile={profile} />

      <StrengthsWeaknesses report={report} />

      {selectedSession ? (
        <SessionDetailView
          session={selectedSession}
          conceptMap={conceptMap}
          onBack={() => setSelectedSessionId(null)}
        />
      ) : (
        <SessionHistoryTable
          sessions={sessionSummaries}
          selectedId={selectedSessionId}
          onSelect={setSelectedSessionId}
        />
      )}
    </div>
  );
}
