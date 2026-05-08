/**
 * TeachingCode — unified code component with four locked variants.
 *
 * Variants (selected via `style` prop):
 *   - "code"     → read-only syntax-highlighted block
 *   - "exercise" → editable code with Submit button (LLM-evaluated)
 *   - "terminal" → standalone shell output with pulsing caret
 *   - "paired"   → editable code + live terminal, Run button streams output
 *
 * Chrome is shared across all variants: path label, language pill, action
 * buttons. NO traffic-light dots. Terminal caret uses 1.4s ease-in-out pulse
 * (opacity 1 → 0.15). Terminal/code lines fade-stagger in on mount.
 */

import { useState, useCallback, useEffect, useRef } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark as prismOneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark as cmOneDark } from "@codemirror/theme-one-dark";
import "./teaching.css";

export type CodeStyle = "code" | "exercise" | "terminal" | "paired";
export type CodeExerciseMode = "write" | "complete" | "fix";

export interface TerminalLine {
  type: "output" | "input" | "error";
  text: string;
}

export interface TeachingCodeProps {
  /** Which variant to render */
  style?: CodeStyle;

  /** Code content (used by "code", "exercise", "paired") */
  code?: string;
  /** Language for highlighting / pill label */
  language?: string;
  /** Optional path/file label in the header */
  caption?: string;

  /* ===== exercise variant ===== */
  /** Task prompt shown above the editor */
  prompt?: string;
  /** Initial editor contents */
  starterCode?: string;
  /** Exercise framing */
  mode?: CodeExerciseMode;
  /** Optional hint, revealed on click */
  hint?: string;
  /** Callback on submission (LLM verifies downstream) */
  onAnswer?: (answer: string, correct: boolean) => void;

  /* ===== terminal variant ===== */
  /** Plain-string output (split on newlines into output lines) */
  output?: string;
  /** Structured lines for colour coding */
  lines?: TerminalLine[];
  /** Header label (defaults per variant) */
  label?: string;

  /* ===== paired variant ===== */
  /** Lines streamed into the terminal when Run is clicked */
  outputLines?: TerminalLine[];
}

const DEFAULT_LANG = "python";

/* ------------------------------------------------------------------ */
/*  Variant: code (read-only block)                                    */
/* ------------------------------------------------------------------ */
function CodeBlock({
  code,
  language,
  caption,
}: {
  code: string;
  language: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    const ok = (success: boolean) => {
      setCopied(success);
      setTimeout(() => setCopied(false), 1200);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(() => ok(true)).catch(() => fallback());
    } else {
      fallback();
    }
    function fallback() {
      try {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        ok(true);
      } catch {
        ok(false);
      }
    }
  };

  return (
    <div className="tc-code-frame tc-code-playing">
      <div className="tc-code-head">
        <span className="tc-code-path">{caption ?? `snippet.${language}`}</span>
        <span className="tc-code-spacer" />
        <span className="tc-code-lang">{language}</span>
        <button
          className="tc-code-action"
          onClick={handleCopy}
          title="Copy code"
          aria-label="Copy code"
        >
          {copied ? "✓ Copied" : "⎘ Copy"}
        </button>
      </div>
      <div className="tc-code-body">
        <SyntaxHighlighter
          language={language}
          style={prismOneDark}
          customStyle={{
            margin: 0,
            padding: "14px 16px",
            background: "transparent",
            fontSize: "12.5px",
            lineHeight: 1.7,
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          }}
          codeTagProps={{
            style: {
              fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            },
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: exercise (editable + submit)                              */
/* ------------------------------------------------------------------ */
function CodeExercise({
  prompt,
  starterCode,
  language,
  caption,
  mode,
  hint,
  onAnswer,
}: {
  prompt: string;
  starterCode: string;
  language: string;
  caption?: string;
  mode: CodeExerciseMode;
  hint?: string;
  onAnswer?: (answer: string, correct: boolean) => void;
}) {
  const [value, setValue] = useState(starterCode);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!value.trim() || submitted) return;
    setSubmitted(true);
    // LLM evaluates downstream; pass `true` as placeholder.
    onAnswer?.(value.trim(), true);
  }, [value, submitted, onAnswer]);

  const modeLabel =
    mode === "fix"
      ? "Fix the code"
      : mode === "complete"
      ? "Complete the code"
      : "Write the code";

  return (
    <div className={`tc-code-exercise tc-code-playing ${submitted ? "tc-code-submitted" : ""}`}>
      <div className="tc-code-ex-prompt-row">
        <span className={`tc-code-ex-badge tc-code-ex-${mode}`}>{modeLabel}</span>
        <p className="tc-code-ex-prompt">{prompt}</p>
      </div>

      <div className="tc-code-frame">
        <div className="tc-code-head">
          <span className="tc-code-path">{caption ?? `exercise.${language} · editable`}</span>
          <span className="tc-code-spacer" />
          <span className="tc-code-lang">{language}</span>
          {!submitted && (
            <button
              className="tc-code-run"
              onClick={handleSubmit}
              disabled={!value.trim()}
              title="Submit answer"
            >
              ▶ Submit
            </button>
          )}
          {submitted && <span className="tc-code-done">✓ Submitted</span>}
        </div>
        <div className="tc-code-editor">
          <CodeMirror
            value={value}
            onChange={setValue}
            extensions={[python()]}
            theme={cmOneDark}
            editable={!submitted}
            basicSetup={{
              lineNumbers: true,
              foldGutter: false,
              highlightActiveLine: !submitted,
              autocompletion: true,
              bracketMatching: true,
              indentOnInput: true,
            }}
            minHeight="100px"
            maxHeight="320px"
          />
        </div>
      </div>

      {hint && !submitted && (
        <div className="tc-code-ex-hint-row">
          {showHint ? (
            <p className="tc-code-ex-hint">{hint}</p>
          ) : (
            <button
              className="tc-code-ex-hint-btn"
              onClick={() => setShowHint(true)}
            >
              Show hint
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: terminal (standalone)                                     */
/* ------------------------------------------------------------------ */
function Terminal({
  lines,
  label,
  caption,
}: {
  lines: TerminalLine[];
  label: string;
  caption?: string;
}) {
  return (
    <div className="tc-code-frame tc-code-playing">
      <div className="tc-code-head">
        <span className="tc-code-path">{caption ?? "~/"}</span>
        <span className="tc-code-spacer" />
        <span className="tc-code-lang">{label}</span>
      </div>
      <div className="tc-code-term-body">
        {lines.length === 0 && (
          <div className="tc-code-term-line tc-code-term-empty">No output</div>
        )}
        {lines.map((line, i) => (
          <div
            key={i}
            className={`tc-code-term-line tc-code-term-${line.type}`}
            style={{ animationDelay: `${i * 70}ms` }}
          >
            {line.type === "input" ? (
              <span className="tc-code-term-cmd">{line.text}</span>
            ) : (
              line.text
            )}
          </div>
        ))}
        {/* Pulsing caret on the last line */}
        <div className="tc-code-term-line" style={{ animationDelay: `${lines.length * 70}ms` }}>
          <span className="tc-code-term-caret" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variant: paired (editable code + live terminal)                    */
/* ------------------------------------------------------------------ */
function Paired({
  code,
  language,
  caption,
  outputLines,
  label,
}: {
  code: string;
  language: string;
  caption?: string;
  outputLines: TerminalLine[];
  label: string;
}) {
  const [value, setValue] = useState(code);
  const [visible, setVisible] = useState<TerminalLine[]>([]);
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleRun = useCallback(() => {
    if (runState === "running") return;
    // Reset
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setVisible([]);
    setRunState("running");

    if (!outputLines || outputLines.length === 0) {
      // No output lines — show "done" immediately
      setRunState("done");
      const revert = window.setTimeout(() => setRunState("idle"), 1200);
      timersRef.current.push(revert);
      return;
    }

    outputLines.forEach((line, i) => {
      const t = window.setTimeout(() => {
        setVisible((prev) => [...prev, line]);
        if (i === outputLines.length - 1) {
          setRunState("done");
          // Revert to "Run" after 1.2s so the user can re-run
          const revert = window.setTimeout(() => setRunState("idle"), 1200);
          timersRef.current.push(revert);
        }
      }, (i + 1) * 260);
      timersRef.current.push(t);
    });
  }, [outputLines, runState]);

  const running = runState === "running";
  const hasRun = runState === "done" || visible.length > 0;

  return (
    <div className="tc-code-paired tc-code-playing">
      <div className="tc-code-frame">
        <div className="tc-code-head">
          <span className="tc-code-path">{caption ?? `main.${language}`}</span>
          <span className="tc-code-spacer" />
          <span className="tc-code-lang">{language}</span>
          <button
            className={`tc-code-run ${running ? "tc-code-running" : ""}`}
            onClick={handleRun}
            disabled={running}
            title="Run code"
          >
            {runState === "running" ? "⏳ Running" : runState === "done" ? "✓ Done" : "▶ Run"}
          </button>
        </div>
        <div className="tc-code-editor">
          <CodeMirror
            value={value}
            onChange={setValue}
            extensions={[python()]}
            theme={cmOneDark}
            basicSetup={{
              lineNumbers: true,
              foldGutter: false,
              highlightActiveLine: true,
              autocompletion: true,
              bracketMatching: true,
              indentOnInput: true,
            }}
            minHeight="140px"
            maxHeight="320px"
          />
        </div>
      </div>

      <div className="tc-code-frame">
        <div className="tc-code-head">
          <span className="tc-code-path">~/ · bash</span>
          <span className="tc-code-spacer" />
          <span className="tc-code-lang">{label}</span>
        </div>
        <div className="tc-code-term-body">
          {visible.length === 0 && !running && !hasRun && (
            <div className="tc-code-term-line tc-code-term-empty">
              Click Run to see the output
            </div>
          )}
          {visible.map((line, i) => (
            <div
              key={i}
              className={`tc-code-term-line tc-code-term-${line.type} tc-code-term-appear`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {line.type === "input" ? (
                <span className="tc-code-term-cmd">{line.text}</span>
              ) : (
                line.text
              )}
            </div>
          ))}
          {(running || hasRun) && (
            <div className="tc-code-term-line">
              <span className="tc-code-term-caret" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Entry point                                                        */
/* ------------------------------------------------------------------ */
export function TeachingCode(props: TeachingCodeProps) {
  const {
    style = "code",
    language = DEFAULT_LANG,
    caption,
  } = props;

  if (style === "exercise") {
    return (
      <CodeExercise
        prompt={props.prompt ?? ""}
        starterCode={props.starterCode ?? props.code ?? ""}
        language={language}
        caption={caption}
        mode={props.mode ?? "write"}
        hint={props.hint}
        onAnswer={props.onAnswer}
      />
    );
  }

  if (style === "terminal") {
    const lines: TerminalLine[] =
      props.lines ??
      (props.output
        ? props.output
            .split("\n")
            .map((text) => ({ type: "output" as const, text }))
        : []);
    return (
      <Terminal
        lines={lines}
        label={props.label ?? "bash"}
        caption={caption}
      />
    );
  }

  if (style === "paired") {
    return (
      <Paired
        code={props.code ?? ""}
        language={language}
        caption={caption}
        outputLines={props.outputLines ?? []}
        label={props.label ?? "out"}
      />
    );
  }

  // Default: "code" — read-only block
  return (
    <CodeBlock
      code={props.code ?? ""}
      language={language}
      caption={caption}
    />
  );
}
