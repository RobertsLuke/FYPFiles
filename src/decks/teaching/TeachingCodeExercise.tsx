import { useState, useCallback } from "react";
import "./teaching.css";

export type CodeExerciseMode = "write" | "complete" | "fix";

interface Props {
  prompt: string;
  starterCode?: string;
  language?: string;
  mode?: CodeExerciseMode;
  hint?: string;
  onAnswer?: (code: string, correct: boolean) => void;
  onComplete?: () => void;
}

export function TeachingCodeExercise({
  prompt, starterCode = "", language = "python", mode = "write", hint, onAnswer, onComplete,
}: Props) {
  const [code, setCode] = useState(starterCode);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!code.trim() || submitted) return;
    setSubmitted(true);
    onAnswer?.(code.trim(), true);
    onComplete?.();
  }, [code, submitted, onAnswer, onComplete]);

  const modeLabel = mode === "fix" ? "Fix the code" : mode === "complete" ? "Complete the code" : "Write the code";
  const modeBadge = mode === "fix" ? "bug-fix" : mode === "complete" ? "fill-in" : "write";

  return (
    <div className={`teaching-code-exercise ${submitted ? "submitted" : ""}`}>
      <div className="code-exercise-header">
        <span className={`code-exercise-badge ${modeBadge}`}>{modeLabel}</span>
        {language && <span className="code-exercise-lang">{language}</span>}
      </div>
      <p className="code-exercise-prompt">{prompt}</p>
      <div className="code-exercise-editor">
        <textarea
          className="code-exercise-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          disabled={submitted}
          spellCheck={false}
          rows={6}
          placeholder={mode === "write" ? "Write your code here..." : undefined}
        />
      </div>
      {hint && !submitted && (
        <div className="code-exercise-hint-area">
          {showHint
            ? <p className="code-exercise-hint">{hint}</p>
            : <button className="code-exercise-hint-btn" onClick={() => setShowHint(true)}>Show hint</button>}
        </div>
      )}
      {!submitted && (
        <button className="code-exercise-submit" onClick={handleSubmit} disabled={!code.trim()}>Submit</button>
      )}
      {submitted && <div className="code-exercise-submitted">Submitted</div>}
    </div>
  );
}
