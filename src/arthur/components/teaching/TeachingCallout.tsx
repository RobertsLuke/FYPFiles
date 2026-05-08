import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

type Tone = "info" | "tip" | "warn" | "warning" | "err" | "error";

interface Props {
  type: Tone;
  title?: string;
  content: string;
}

const ICONS: Record<string, string> = { info: "i", tip: "✓", warn: "!", err: "✕" };
const DEFAULT_TITLES: Record<string, string> = {
  info: "Worth knowing",
  tip: "Tip",
  warn: "Careful",
  err: "Common misread",
};

function normaliseTone(t: Tone): "info" | "tip" | "warn" | "err" {
  if (t === "warning") return "warn";
  if (t === "error") return "err";
  return t as "info" | "tip" | "warn" | "err";
}

/** Locked from FINALS_v2 — wrapped in stack container for entry stagger + tone-tinted hover glow. */
export function TeachingCallout({ type, title, content }: Props) {
  const tone = normaliseTone(type);
  const p = usePlayOnMount("tc-callout-stack");
  return (
    <div className={p.className} ref={p.ref}>
      <div className={`tc-callout tc-callout-${tone}`}>
        <div className="tc-callout-ico">{ICONS[tone]}</div>
        <div>
          <b>{title ?? DEFAULT_TITLES[tone]}</b> — {content}
        </div>
      </div>
    </div>
  );
}
