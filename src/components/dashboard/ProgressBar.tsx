interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "default" | "success" | "warning" | "error";
}

export function ProgressBar({ value, max = 1, variant = "default" }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const fillClass = variant === "default" ? "progress-bar-fill" : `progress-bar-fill ${variant}`;

  return (
    <div className="progress-bar-track">
      <div className={fillClass} style={{ width: `${pct}%` }} />
    </div>
  );
}
