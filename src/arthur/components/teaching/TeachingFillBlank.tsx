import { useState, useRef } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface Props {
  sentence: string; // Use "___" for the blank
  correctAnswer: string;
  hint?: string;
  onAnswer?: (answer: string, correct: boolean) => void;
  /**
   * `"type"` (default) — text input with Check button.
   * `"drag"` — pool of pills, drag the right one into the slot.
   *
   * `"choose"` and `"reveal"` are deprecated (FINALS_v2). They now route
   * to `"type"` so existing lessons keep working.
   */
  style?: "type" | "drag" | "choose" | "reveal";
  /** Pool labels for the `"drag"` variant. If omitted, sensible defaults are used. */
  options?: string[];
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

  if (s === c) return true;
  if (s.includes(c) || c.includes(s)) return true;

  const stripSuffix = (v: string) =>
    v.replace(/s$/, "").replace(/years?$/, "").replace(/times?$/, "").trim();
  if (stripSuffix(s) === stripSuffix(c)) return true;

  const toNumber = (v: string): number | null => {
    let n = v.replace(/[,x×\s]/g, "");
    n = n.replace(/thousand/g, "000");
    n = n.replace(/million/g, "000000");
    n = n.replace(/billion/g, "000000000");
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

  const sDigits = s.replace(/\D/g, "");
  const cDigits = c.replace(/\D/g, "");
  if (sDigits.length > 0 && cDigits.length > 0 && sDigits === cDigits) return true;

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

/** Default distractor pool (generic filler if caller doesn't pass options) */
const GENERIC_DISTRACTORS = ["photons", "half", "electrons", "nucleus", "signal", "wave", "field", "cell"];

function buildOptions(correct: string, provided?: string[]): string[] {
  if (provided && provided.length > 0) {
    if (!provided.some((o) => o.toLowerCase() === correct.toLowerCase())) {
      return shuffle([...provided, correct]);
    }
    return shuffle(provided);
  }
  const distractors = GENERIC_DISTRACTORS.filter(
    (d) => d.toLowerCase() !== correct.toLowerCase(),
  ).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function TeachingFillBlank(props: Props) {
  const incoming = props.style ?? "type";
  // FINALS_v2: choose/reveal are abandoned; route them to type so existing lessons keep working.
  const style: "type" | "drag" =
    incoming === "drag" ? "drag" : "type";
  if (incoming === "choose" || incoming === "reveal") {
    if (typeof console !== "undefined" && import.meta?.env?.DEV) {
      console.warn(`[TeachingFillBlank] style="${incoming}" is deprecated; rendering "type" instead.`);
    }
  }
  return style === "drag" ? <FillBlankDrag {...props} /> : <FillBlankType {...props} />;
}

/* --- TYPE --- */
function FillBlankType({ sentence, correctAnswer, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const p = usePlayOnMount("tc-fb");

  const parts = sentence.split("___");

  const handleSubmit = () => {
    const isCorrect = fuzzyMatch(answer, correctAnswer);
    if (isCorrect) {
      setState("correct");
      onAnswer?.(answer.trim(), true);
    } else {
      setState("wrong");
      setTimeout(() => setState("idle"), 520);
      onAnswer?.(answer.trim(), false);
    }
  };

  const stateCls = state === "correct" ? "tc-correct" : state === "wrong" ? "tc-wrong" : "";

  return (
    <div className={`${p.className} tc-fb-type`} ref={p.ref}>
      <p className="tc-fb-prose">
        {parts[0]}
        <input
          type="text"
          className={`tc-fb-slot-type ${stateCls}`}
          value={answer}
          disabled={state === "correct"}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && answer.trim() && state !== "correct") {
              handleSubmit();
            }
          }}
          size={Math.max(6, correctAnswer.length + 2)}
        />
        {parts[1]}
      </p>
      {hint && state !== "correct" && (
        <p className="tc-fb-hint">Hint: {hint}</p>
      )}
      {state !== "correct" && (
        <button
          className="tc-fb-check"
          onClick={handleSubmit}
          disabled={!answer.trim()}
        >
          Check
        </button>
      )}
      {state === "correct" && (
        <p className="tc-fb-feedback tc-correct">Correct!</p>
      )}
    </div>
  );
}

/* --- DRAG --- */
function FillBlankDrag({ sentence, correctAnswer, hint, onAnswer, options }: Props) {
  const parts = sentence.split("___");
  const [pool] = useState(() => buildOptions(correctAnswer, options));
  const [filled, setFilled] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const [usedOptions, setUsedOptions] = useState<Set<string>>(new Set());
  const dragVal = useRef<string | null>(null);
  const p = usePlayOnMount("tc-fb");

  const handleDragStart = (e: React.DragEvent, val: string) => {
    if (state === "correct") { e.preventDefault(); return; }
    dragVal.current = val;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", val);
  };

  const handleDrop = () => {
    setOver(false);
    const val = dragVal.current;
    dragVal.current = null;
    if (val === null || state === "correct") return;
    if (fuzzyMatch(val, correctAnswer)) {
      setFilled(val);
      setState("correct");
      setUsedOptions((prev) => new Set(prev).add(val));
      onAnswer?.(val, true);
    } else {
      setFilled(val);
      setState("wrong");
      setTimeout(() => {
        setFilled(null);
        setState("idle");
      }, 700);
      onAnswer?.(val, false);
    }
  };

  const slotCls =
    state === "correct"
      ? "tc-correct"
      : state === "wrong"
        ? "tc-wrong"
        : over
          ? "tc-over"
          : filled
            ? "tc-filled"
            : "";

  return (
    <div className={`${p.className} tc-fb-drag`} ref={p.ref}>
      <p className="tc-fb-prose">
        {parts[0]}
        <span
          className={`tc-fb-slot-drag ${slotCls}`}
          onDragOver={(e) => {
            if (state === "correct") return;
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={handleDrop}
        >
          {filled ?? "___"}
        </span>
        {parts[1]}
      </p>
      {hint && state !== "correct" && (
        <p className="tc-fb-hint">Hint: {hint}</p>
      )}
      <div className="tc-fb-pool">
        {pool.map((val) => {
          const used = usedOptions.has(val);
          return (
            <button
              key={val}
              type="button"
              className={`tc-fb-pill ${used ? "tc-placed" : ""}`}
              draggable={!used && state !== "correct"}
              onDragStart={(e) => handleDragStart(e, val)}
              onDragEnd={() => {
                dragVal.current = null;
              }}
            >
              {val}
            </button>
          );
        })}
      </div>
    </div>
  );
}
