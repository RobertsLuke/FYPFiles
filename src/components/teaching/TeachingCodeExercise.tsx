/**
 * TeachingCodeExercise — interactive code editor for verification.
 *
 * Students write or complete code in a real editor with syntax highlighting,
 * line numbers, and auto-indentation. Submits the code for LLM evaluation.
 *
 * Modes:
 *   - "write": Empty editor, student writes from scratch
 *   - "complete": Starter code provided, student fills in the missing parts
 *   - "fix": Broken code provided, student fixes the bug
 */

import { useState, useCallback } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import "./teaching.css";

export type CodeExerciseMode = "write" | "complete" | "fix";

interface Props {
  /** What the student needs to do */
  prompt: string;
  /** Starting code (for "complete" and "fix" modes) */
  starterCode?: string;
  /** Language for syntax highlighting */
  language?: string;
  /** Exercise mode */
  mode?: CodeExerciseMode;
  /** Optional hint */
  hint?: string;
  /** Callback when student submits their code */
  onAnswer?: (code: string, correct: boolean) => void;
}

export function TeachingCodeExercise({
  prompt,
  starterCode = "",
  language = "python",
  mode = "write",
  hint,
  onAnswer,
}: Props) {
  const [code, setCode] = useState(starterCode);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!code.trim() || submitted) return;
    setSubmitted(true);
    // For code exercises, we always send to the LLM for evaluation
    // The "correct" param here is a placeholder — real evaluation happens in the state machine
    onAnswer?.(code.trim(), true);
  }, [code, submitted, onAnswer]);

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
        <CodeMirror
          value={code}
          onChange={setCode}
          extensions={[python()]}
          theme={oneDark}
          editable={!submitted}
          basicSetup={{
            lineNumbers: true,
            foldGutter: false,
            highlightActiveLine: !submitted,
            autocompletion: true,
            bracketMatching: true,
            indentOnInput: true,
          }}
          minHeight="80px"
          maxHeight="300px"
        />
      </div>

      {hint && !submitted && (
        <div className="code-exercise-hint-area">
          {showHint ? (
            <p className="code-exercise-hint">{hint}</p>
          ) : (
            <button
              className="code-exercise-hint-btn"
              onClick={() => setShowHint(true)}
            >
              Show hint
            </button>
          )}
        </div>
      )}

      {!submitted && (
        <button
          className="code-exercise-submit"
          onClick={handleSubmit}
          disabled={!code.trim()}
        >
          Submit
        </button>
      )}

      {submitted && (
        <div className="code-exercise-submitted">
          Submitted
        </div>
      )}
    </div>
  );
}
