import "./teaching.css";

interface Props {
  type: "info" | "tip" | "warning";
  title?: string;
  content: string;
}

const ICONS: Record<string, string> = {
  info: "\u2139\uFE0F",
  tip: "\uD83D\uDCA1",
  warning: "\u26A0\uFE0F",
};

export function TeachingCallout({ type, title, content }: Props) {
  return (
    <div className={`teaching-callout callout-${type}`}>
      <div className="callout-header">
        <span className="callout-icon">{ICONS[type]}</span>
        <span className="callout-title">{title ?? type.charAt(0).toUpperCase() + type.slice(1)}</span>
      </div>
      <p className="callout-content">{content}</p>
    </div>
  );
}
