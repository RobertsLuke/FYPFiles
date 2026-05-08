/**
 * TeachingCodeWithTerminal — code snippet with a Run button that
 * triggers the terminal to "print" output line by line.
 *
 * Used for teaching: shows code, student clicks Run, output appears
 * in the terminal below with a typing effect.
 */

import { useState, useCallback, useRef } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./teaching.css";

interface OutputLine {
  type: "output" | "input" | "error";
  text: string;
}

interface Props {
  code: string;
  language?: string;
  caption?: string;
  /** Lines to display in the terminal when Run is clicked */
  outputLines: OutputLine[];
  /** Terminal label */
  terminalLabel?: string;
}

export function TeachingCodeWithTerminal({
  code,
  language = "python",
  caption,
  outputLines,
  terminalLabel = "Output",
}: Props) {
  const [hasRun, setHasRun] = useState(false);
  const [visibleLines, setVisibleLines] = useState<OutputLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number[]>([]);

  const handleRun = useCallback(() => {
    if (isRunning || hasRun) return;
    setIsRunning(true);
    setVisibleLines([]);

    // Clear any existing timers
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];

    // Animate lines appearing one by one
    outputLines.forEach((line, i) => {
      const timer = window.setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        if (i === outputLines.length - 1) {
          setIsRunning(false);
          setHasRun(true);
        }
      }, (i + 1) * 300);
      timerRef.current.push(timer);
    });
  }, [isRunning, hasRun, outputLines]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="teaching-code-terminal">
      {/* Code block */}
      <div className="teaching-code">
        <div className="code-header">
          {caption && <span className="code-caption">{caption}</span>}
          <span className="code-lang">{language}</span>
          <button
            className={`code-run-inline ${!hasRun && !isRunning ? "ready" : ""} ${isRunning ? "running" : ""}`}
            onClick={handleRun}
            disabled={isRunning || hasRun}
            title="Run code"
          >
            {isRunning ? "⏳" : hasRun ? "✓" : "▶"}
          </button>
          <button className="code-copy" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          customStyle={{
            margin: 0,
            fontSize: "0.85rem",
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>

      {/* Terminal */}
      <div className={`teaching-terminal ${!hasRun && visibleLines.length === 0 ? "waiting" : ""}`}>
        <div className="terminal-header">
          <span className="terminal-dot red" />
          <span className="terminal-dot yellow" />
          <span className="terminal-dot green" />
          <span className="terminal-label">{terminalLabel}</span>
        </div>
        <div className="terminal-body">
          {visibleLines.length === 0 && !isRunning && (
            <div className="terminal-line empty">Click Run to see the output</div>
          )}
          {visibleLines.map((line, i) => (
            <div key={i} className={`terminal-line ${line.type} appear`}>
              {line.type === "input" && <span className="terminal-prompt">{">>> "}</span>}
              {line.text}
            </div>
          ))}
          {isRunning && (
            <div className="terminal-cursor" />
          )}
        </div>
      </div>
    </div>
  );
}
