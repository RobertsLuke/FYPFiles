import { useEffect, useMemo, useRef, useState } from "react";
import "./teaching.css";

interface PollOption {
  label: string;
  value: string;
}

interface Props {
  question: string;
  options: PollOption[];
  onVote?: (value: string) => void;
  /** Pre-baked distribution; values summing to 100. */
  results?: { value: string; pct: number }[];
  /** Highlight one bar as the student's pick. */
  myPick?: string;
  /** Number of respondents shown in the footer meta. */
  responses?: number;
}

/**
 * Generate a fake distribution across the options that sums to 100.
 * Uses a simple decaying weight so the visual lands (biggest first bar).
 */
function fakeDistribution(options: PollOption[], myPick?: string): { value: string; pct: number }[] {
  if (options.length === 0) return [];
  // Seeded-ish weights (stable across renders for the same options array order)
  const weights = options.map((_, i) => Math.max(6, 70 - i * 16 + ((i * 13) % 9)));
  const total = weights.reduce((a, b) => a + b, 0);
  let raw = weights.map((w) => (w / total) * 100);

  // If a pick is known, bias slightly toward it so it reads as "popular pick"
  if (myPick) {
    const idx = options.findIndex((o) => o.value === myPick);
    if (idx >= 0) {
      const boost = 18;
      raw = raw.map((v, i) => (i === idx ? v + boost : Math.max(4, v - boost / (raw.length - 1))));
    }
  }

  // Round and rebalance so the visible percentages sum to exactly 100.
  const rounded = raw.map((v) => Math.round(v));
  const diff = 100 - rounded.reduce((a, b) => a + b, 0);
  if (rounded.length > 0) rounded[0] += diff;
  return options.map((o, i) => ({ value: o.value, pct: rounded[i] }));
}

export function TeachingPoll({ question, options, onVote, results, myPick, responses }: Props) {
  const [selected, setSelected] = useState<string | null>(myPick ?? null);
  const [submitted, setSubmitted] = useState<boolean>(Boolean(myPick || results));
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const distribution = useMemo(() => {
    if (results && results.length > 0) return results;
    return fakeDistribution(options, selected ?? myPick);
  }, [options, results, selected, myPick]);

  // Trigger the entry animation on mount (and again when the distribution is first revealed).
  useEffect(() => {
    if (!submitted) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPlaying(true));
    });
    return () => cancelAnimationFrame(id);
  }, [submitted]);

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    onVote?.(selected);
  };

  const pctFor = (value: string): number => {
    const match = distribution.find((d) => d.value === value);
    return match ? match.pct : 0;
  };

  return (
    <div className={`tc-poll ${playing ? "tc-poll-playing" : ""}`} ref={rootRef}>
      <div className="tc-poll-q">{question}</div>

      {!submitted && (
        <div className="tc-poll-choices">
          {options.map((opt) => (
            <label
              key={opt.value}
              className={`tc-poll-choice ${selected === opt.value ? "tc-poll-choice-selected" : ""}`}
            >
              <input
                type="radio"
                name={`tc-poll-${question}`}
                value={opt.value}
                checked={selected === opt.value}
                onChange={() => setSelected(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
          <button
            className="tc-poll-submit"
            onClick={handleSubmit}
            disabled={!selected}
            type="button"
          >
            Submit
          </button>
        </div>
      )}

      {submitted && (
        <>
          <div className="tc-poll-bars">
            {options.map((opt, i) => {
              const pct = pctFor(opt.value);
              const isMe = selected === opt.value || myPick === opt.value;
              return (
                <div
                  key={opt.value}
                  className={`tc-poll-bar ${isMe ? "tc-poll-bar-me" : ""}`}
                  style={{ ["--tc-poll-idx" as string]: i }}
                >
                  <span className="tc-poll-lbl">
                    {opt.label}
                    {isMe ? " \u2713 your pick" : ""}
                  </span>
                  <span className="tc-poll-pct">{pct}%</span>
                  <span className="tc-poll-rail">
                    <span
                      className="tc-poll-fill"
                      style={{ width: playing ? `${pct}%` : "0%" }}
                    />
                  </span>
                </div>
              );
            })}
          </div>
          {typeof responses === "number" && (
            <div className="tc-poll-meta">
              {responses} responses &middot; class average
            </div>
          )}
        </>
      )}
    </div>
  );
}
