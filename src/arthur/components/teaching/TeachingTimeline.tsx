import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface TimelineEvent {
  date: string;
  title: string;
  description?: string;
}

interface Props {
  events: TimelineEvent[];
  /** vertical (default) or horizontal layout. */
  orientation?: "vertical" | "horizontal";
}

/** Locked from FINALS_v2 — entry stagger row-then-dot. */
export function TeachingTimeline({ events, orientation = "vertical" }: Props) {
  const isHorizontal = orientation === "horizontal";
  const p = usePlayOnMount(isHorizontal ? "tc-timeline-h" : "tc-timeline");

  if (isHorizontal) {
    return (
      <div className={p.className} ref={p.ref}>
        {events.map((e, i) => (
          <div key={i} className="tc-th-item">
            <div className="tc-th-pt" />
            <span className="tc-th-when">{e.date}</span>
            <div className="tc-th-ttl">{e.title}</div>
            {e.description && <div className="tc-th-d">{e.description}</div>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={p.className} ref={p.ref}>
      {events.map((e, i) => (
        <div key={i} className="tc-tl-item">
          <div className="tc-tl-pt" />
          <div className="tc-tl-body">
            <div className="tc-tl-when">{e.date}</div>
            <div className="tc-tl-ttl">{e.title}</div>
            {e.description && <div className="tc-tl-d">{e.description}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
