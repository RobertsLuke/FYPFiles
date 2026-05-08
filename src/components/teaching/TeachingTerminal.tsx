/**
 * TeachingTerminal — displays code output in a terminal-style window.
 *
 * Used below TeachingCode to show what the code produces.
 * Can also show interactive input/output sequences.
 */

import "./teaching.css";

interface OutputLine {
  type: "output" | "input" | "error";
  text: string;
}

interface Props {
  /** Simple string output */
  output?: string;
  /** Structured output with line types for colour coding */
  lines?: OutputLine[];
  /** Optional label */
  label?: string;
}

export function TeachingTerminal({ output, lines, label }: Props) {
  const displayLines: OutputLine[] = lines ?? (output
    ? output.split("\n").map((text) => ({ type: "output" as const, text }))
    : []);

  return (
    <div className="teaching-terminal">
      <div className="terminal-header">
        <span className="terminal-dot red" />
        <span className="terminal-dot yellow" />
        <span className="terminal-dot green" />
        <span className="terminal-label">{label ?? "Output"}</span>
      </div>
      <div className="terminal-body">
        {displayLines.map((line, i) => (
          <div key={i} className={`terminal-line ${line.type}`}>
            {line.type === "input" && <span className="terminal-prompt">{">>> "}</span>}
            {line.text}
          </div>
        ))}
        {displayLines.length === 0 && (
          <div className="terminal-line empty">No output</div>
        )}
      </div>
    </div>
  );
}
