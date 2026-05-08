import "./teaching.css";

interface Props {
  current: number;
  total: number;
  label?: string;
}

export function TeachingProgress({ current, total, label }: Props) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="teaching-progress">
      {label && <span className="progress-label">{label}</span>}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-text">
        {current}/{total} ({pct}%)
      </span>
    </div>
  );
}
