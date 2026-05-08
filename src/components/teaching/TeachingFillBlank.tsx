import { useState } from "react";
import "./teaching.css";

interface Props {
  sentence: string;       // Use "___" for the blank
  correctAnswer: string;
  hint?: string;
  onAnswer?: (answer: string, correct: boolean) => void;
}

/**
 * Fuzzy match: normalise both strings and check if they're close enough.
 * Handles numeric formats, abbreviations, common suffixes, and mild typos.
 */
function fuzzyMatch(student: string, correct: string): boolean {
  const normalise = (s: string) =>
    s.trim().toLowerCase()
      .replace(/[.,!?;:'"\-–—x×]/g, "")
      .replace(/\s+/g, " ");

  const s = normalise(student);
  const c = normalise(correct);

  // Exact match
  if (s === c) return true;

  // One contains the other
  if (s.includes(c) || c.includes(s)) return true;

  // Strip common suffixes
  const stripSuffix = (v: string) =>
    v.replace(/s$/, "").replace(/years?$/, "").replace(/times?$/, "").trim();
  if (stripSuffix(s) === stripSuffix(c)) return true;

  // Normalise numbers: "2 million" → 2000000, "2,000,000" → 2000000, "x2000" → 2000
  const toNumber = (v: string): number | null => {
    let n = v.replace(/[,x×\s]/g, "");
    // Word forms
    n = n.replace(/thousand/g, "000");
    n = n.replace(/million/g, "000000");
    n = n.replace(/billion/g, "000000000");
    // "2 million" → "2000000"
    const parts = v.toLowerCase().split(/\s+/);
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      if (!isNaN(num)) {
        if (parts[1].startsWith("thousand")) return num * 1000;
        if (parts[1].startsWith("million")) return num * 1000000;
        if (parts[1].startsWith("billion")) return num * 1000000000;
      }
    }
    const parsed = parseFloat(n);
    return isNaN(parsed) ? null : parsed;
  };

  const sNum = toNumber(s);
  const cNum = toNumber(c);
  if (sNum !== null && cNum !== null && sNum === cNum) return true;

  // Extract all digits and compare
  const sDigits = s.replace(/\D/g, "");
  const cDigits = c.replace(/\D/g, "");
  if (sDigits.length > 0 && cDigits.length > 0 && sDigits === cDigits) return true;

  // Levenshtein for short strings (catches typos)
  if (s.length < 20 && c.length < 20) {
    const dist = levenshtein(s, c);
    const maxLen = Math.max(s.length, c.length);
    if (maxLen > 0 && dist / maxLen <= 0.25) return true;
  }

  return false;
}

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

export function TeachingFillBlank({ sentence, correctAnswer, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const parts = sentence.split("___");

  const handleSubmit = () => {
    const correct = fuzzyMatch(answer, correctAnswer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer?.(answer.trim(), correct);
  };

  return (
    <div className="teaching-fill-blank">
      <p className="fill-sentence">
        {parts[0]}
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted}
          placeholder="..."
          className={submitted ? (isCorrect ? "correct" : "incorrect") : ""}
        />
        {parts[1]}
      </p>
      {hint && !submitted && <p className="fill-hint">Hint: {hint}</p>}
      {!submitted && (
        <button
          className="fill-submit"
          onClick={handleSubmit}
          disabled={!answer.trim()}
        >
          Check
        </button>
      )}
      {submitted && (
        <p className={`fill-feedback ${isCorrect ? "correct" : "incorrect"}`}>
          {isCorrect ? "Correct!" : `The answer is: ${correctAnswer}`}
        </p>
      )}
    </div>
  );
}
