import { useState } from "react";
import "../card.css";

interface TerminalLine {
  type: "output" | "input" | "error";
  text: string;
}

interface Props {
  prompt: string;
  starterCode?: string;
  language?: string;
  mode?: "write" | "complete" | "fix";
  hint?: string;
  expectedOutput?: string;
  outputLines?: TerminalLine[];
  onRate?: (rating: number) => void;
}

const RATING_LABELS = [
  { num: 1, label: "No clue", color: "#ef4444" },
  { num: 2, label: "Hard", color: "#f59e0b" },
  { num: 3, label: "Okay", color: "#eab308" },
  { num: 4, label: "Good", color: "#84cc16" },
  { num: 5, label: "Easy", color: "#19c37d" },
];

export function CodeExerciseCard({ prompt, starterCode, language, mode, hint, expectedOutput, outputLines, onRate }: Props) {
  const [code, setCode] = useState(starterCode ?? "");
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  const handleSubmit = () => {
    if (!code.trim() || submitted) return;
    setSubmitted(true);
  };

  const handleRate = (num: number) => {
    setSelectedRating(num);
    // Small delay so the user sees the selection before the card advances
    setTimeout(() => onRate?.(num), 300);
  };

  const expectedText = expectedOutput
    ?? outputLines?.filter(l => l.type === "output").map(l => l.text).join("\n")
    ?? "";

  return (
    <div className="deck-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg-raised, #1a1a22)", borderRadius: "var(--card-radius, 22px)", overflow: "auto", WebkitOverflowScrolling: "touch" }}>

        {/* Prompt */}
        <div style={{ padding: "14px 16px 8px", flexShrink: 0 }}>
          <span style={{ display: "inline-block", padding: "2px 7px", borderRadius: 5, background: "rgba(78,163,255,0.15)", color: "#4ea3ff", fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {mode === "fix" ? "Fix the code" : "Write the code"}
          </span>
          <p style={{ margin: "6px 0 0", fontSize: "13px", fontWeight: 600, color: "var(--fg-primary, #fff)", lineHeight: 1.35 }}>{prompt}</p>
        </div>

        {/* Code input */}
        <div style={{ padding: "0 10px", flexShrink: 0 }}>
          <div style={{ background: "#0d1117", borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", padding: "4px 10px", fontSize: "10px", color: "#8b949e", borderBottom: "1px solid #21262d" }}>
              <span style={{ flex: 1 }}>{language ?? "python"}</span>
              {!submitted && (
                <button
                  onClick={handleSubmit}
                  disabled={!code.trim()}
                  style={{ padding: "3px 10px", fontSize: "10px", fontWeight: 600, border: "none", borderRadius: 5, background: code.trim() ? "#238636" : "#21262d", color: "#fff", cursor: code.trim() ? "pointer" : "default" }}
                >
                  ▶ Submit
                </button>
              )}
              {submitted && (
                <span style={{ fontSize: "10px", color: "#3fb950" }}>✓ Done</span>
              )}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={submitted}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              rows={3}
              style={{
                width: "100%", padding: "8px 10px", fontSize: "14px",
                fontFamily: "monospace", background: "transparent",
                color: "#e6edf3", border: "none", outline: "none",
                resize: "none", lineHeight: 1.5, boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        {/* Hint */}
        {hint && !submitted && (
          <div style={{ padding: "6px 16px 0", flexShrink: 0 }}>
            {showHint ? (
              <p style={{ fontSize: "11px", color: "#8b949e", margin: 0 }}>{hint}</p>
            ) : (
              <button onClick={() => setShowHint(true)} style={{ fontSize: "11px", color: "#8b949e", background: "none", border: "none", cursor: "pointer", padding: 0 }}>Show hint</button>
            )}
          </div>
        )}

        {/* Result + rating after submit */}
        {submitted && (
          <div style={{ padding: "8px 10px 0", flexShrink: 0 }}>
            {/* Expected output */}
            <div style={{ background: "#0d1117", borderRadius: 8, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ padding: "4px 10px", fontSize: "10px", color: "#8b949e", borderBottom: "1px solid #21262d" }}>
                Expected output
              </div>
              <div style={{ padding: "6px 10px", fontSize: "13px", fontFamily: "monospace", color: "#3fb950", lineHeight: 1.5 }}>
                {expectedText ? expectedText.split("\n").map((line, i) => (
                  <div key={i}>{line}</div>
                )) : <div style={{ color: "#3fb950" }}>{prompt}</div>}
              </div>
            </div>

            {/* Rating */}
            <div style={{ textAlign: "center", paddingBottom: 12 }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "#c5c7d0", margin: "0 0 6px" }}>How did you do?</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
                {RATING_LABELS.map(({ num, label, color }) => {
                  const isSelected = selectedRating === num;
                  return (
                    <button
                      key={num}
                      onClick={() => handleRate(num)}
                      disabled={selectedRating !== null}
                      style={{
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 1,
                        padding: "5px 6px", borderRadius: 8,
                        border: `1.5px solid ${isSelected ? color : color + "33"}`,
                        background: isSelected ? color : "transparent",
                        cursor: selectedRating !== null ? "default" : "pointer",
                        minWidth: 42,
                        opacity: selectedRating !== null && !isSelected ? 0.3 : 1,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <span style={{ fontSize: "14px", fontWeight: 700, color: isSelected ? "#fff" : color, lineHeight: 1 }}>{num}</span>
                      <span style={{ fontSize: "8px", color: isSelected ? "rgba(255,255,255,0.8)" : "#8b949e", lineHeight: 1 }}>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
