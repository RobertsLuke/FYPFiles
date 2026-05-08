import { useState } from "react";
import type { TerminalLine } from "../../components/teaching/TeachingCode";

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

  const handleSubmit = () => {
    if (!code.trim() || submitted) return;
    setSubmitted(true);
  };

  const expectedText = expectedOutput
    ?? outputLines?.filter(l => l.type === "output").map(l => l.text).join("\n")
    ?? "";

  return (
    <div className="deck-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg-raised, #1a1a22)", borderRadius: "var(--card-radius, 22px)", overflow: "hidden" }}>

        {/* Prompt */}
        <div style={{ padding: "16px 20px 10px" }}>
          <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, background: "var(--accent-soft, rgba(78,163,255,0.15))", color: "var(--accent, #4ea3ff)", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {mode === "fix" ? "Fix the code" : "Write the code"}
          </span>
          <p style={{ margin: "8px 0 0", fontSize: "14px", fontWeight: 600, color: "var(--fg-primary)", lineHeight: 1.4 }}>{prompt}</p>
        </div>

        {/* Code editor — compact */}
        <div style={{ padding: "0 12px" }}>
          <div style={{ background: "#0d1117", borderRadius: 10, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", padding: "5px 12px", fontSize: "11px", color: "#8b949e", borderBottom: "1px solid #21262d", flexShrink: 0 }}>
              <span style={{ flex: 1 }}>exercise.{language ?? "py"}</span>
              <span style={{ padding: "1px 6px", borderRadius: 4, background: "#21262d", fontSize: "10px" }}>{language ?? "python"}</span>
              {!submitted && (
                <button
                  onClick={handleSubmit}
                  disabled={!code.trim()}
                  style={{ marginLeft: 8, padding: "3px 10px", fontSize: "11px", fontWeight: 600, border: "none", borderRadius: 6, background: "#238636", color: "#fff", cursor: code.trim() ? "pointer" : "not-allowed", opacity: code.trim() ? 1 : 0.4 }}
                >
                  ▶ Submit
                </button>
              )}
              {submitted && (
                <span style={{ marginLeft: 8, fontSize: "11px", color: "#3fb950" }}>✓ Submitted</span>
              )}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={submitted}
              spellCheck={false}
              rows={3}
              style={{
                width: "100%", padding: "8px 12px", fontSize: "13px", fontFamily: "'JetBrains Mono', monospace",
                background: "transparent", color: "#e6edf3", border: "none", outline: "none", resize: "none",
                lineHeight: 1.6, boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        {/* Hint */}
        {hint && !submitted && (
          <div style={{ padding: "6px 20px 0" }}>
            {showHint ? (
              <p style={{ fontSize: "12px", color: "var(--fg-muted)", margin: 0 }}>{hint}</p>
            ) : (
              <button onClick={() => setShowHint(true)} style={{ fontSize: "12px", color: "var(--fg-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>Show hint</button>
            )}
          </div>
        )}

        {/* Result + rating after submission */}
        {submitted && (
          <div style={{ padding: "8px 12px 0", flex: "1 1 auto", display: "flex", flexDirection: "column", minHeight: 0 }}>
            {/* Expected output */}
            <div style={{ background: "#0d1117", borderRadius: 10, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", padding: "5px 12px", fontSize: "11px", color: "#8b949e", borderBottom: "1px solid #21262d" }}>
                <span>Expected output</span>
              </div>
              <div style={{ padding: "8px 12px", fontSize: "13px", fontFamily: "'JetBrains Mono', monospace", color: "#3fb950", lineHeight: 1.6 }}>
                {expectedText ? expectedText.split("\n").map((line, i) => (
                  <div key={i}>{line}</div>
                )) : <div style={{ color: "#8b949e" }}>Check your answer against the prompt</div>}
              </div>
            </div>

            {/* Rating */}
            <div style={{ textAlign: "center", paddingBottom: 14 }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--fg-secondary, #c5c7d0)", margin: "0 0 8px" }}>How did you do?</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 6 }}>
                {RATING_LABELS.map(({ num, label, color }) => (
                  <button
                    key={num}
                    onClick={() => onRate?.(num)}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                      padding: "6px 8px", borderRadius: 10, border: "1px solid var(--divider, #333)",
                      background: "transparent", cursor: "pointer", minWidth: 48, transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = color; e.currentTarget.style.borderColor = color; (e.currentTarget.querySelector(".r-num") as HTMLElement).style.color = "#fff"; (e.currentTarget.querySelector(".r-lbl") as HTMLElement).style.color = "rgba(255,255,255,0.8)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--divider, #333)"; (e.currentTarget.querySelector(".r-num") as HTMLElement).style.color = color; (e.currentTarget.querySelector(".r-lbl") as HTMLElement).style.color = "var(--fg-muted, #888)"; }}
                  >
                    <span className="r-num" style={{ fontSize: "15px", fontWeight: 700, color, lineHeight: 1 }}>{num}</span>
                    <span className="r-lbl" style={{ fontSize: "9px", color: "var(--fg-muted, #888)", lineHeight: 1 }}>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
