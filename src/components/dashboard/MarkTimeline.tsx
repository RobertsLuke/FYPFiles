import type { ConceptEvent } from "../../core/models";
import type { ConceptInfo } from "../../hooks/useDashboard";

interface ConceptTimelineProps {
  conceptTimeline: ConceptEvent[];
  conceptMap: Map<string, ConceptInfo>;
  startedAt: string;
}

function formatRelativeTime(startMs: number, eventMs: number): string {
  const diffMs = eventMs - startMs;
  if (diffMs < 0) return "+0s";
  const totalSeconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `+${seconds}s`;
  return `+${minutes}m ${seconds}s`;
}

export function ConceptTimeline({ conceptTimeline, conceptMap, startedAt }: ConceptTimelineProps) {
  if (conceptTimeline.length === 0) {
    return <p className="db-empty">No concepts proven in this session.</p>;
  }

  const startMs = new Date(startedAt).getTime();

  return (
    <div className="timeline-list">
      {conceptTimeline.map((event, i) => {
        const info = conceptMap.get(event.conceptId);
        const eventMs = new Date(event.earnedAt).getTime();
        const isGrounding = event.attemptNumber === 0;

        return (
          <div key={`${event.conceptId}-${i}`} className={`timeline-event ${isGrounding ? "grounding" : ""}`}>
            <div className="timeline-event-time">
              {formatRelativeTime(startMs, eventMs)}
            </div>
            <div className="timeline-event-detail">
              {info?.detail ?? event.conceptId}
            </div>
            <div className="timeline-event-meta">
              {info?.granuleId ?? event.granuleId}
              {" · "}
              {isGrounding ? "Demonstrated in grounding" : `Attempt ${event.attemptNumber}`}
            </div>
          </div>
        );
      })}
    </div>
  );
}
