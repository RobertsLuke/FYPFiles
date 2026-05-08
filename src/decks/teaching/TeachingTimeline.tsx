import "./teaching.css";

interface TimelineEvent {
  date: string;
  title: string;
  description?: string;
}

interface Props {
  events: TimelineEvent[];
}

export function TeachingTimeline({ events }: Props) {
  return (
    <div className="teaching-timeline">
      {events.map((event, i) => (
        <div key={i} className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-content">
            <span className="timeline-date">{event.date}</span>
            <strong className="timeline-title">{event.title}</strong>
            {event.description && <p>{event.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
