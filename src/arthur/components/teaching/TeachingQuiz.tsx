import { useState, useRef, useEffect } from "react";
import "./teaching.css";

interface QuizOption {
  label: string;
  correct: boolean;
}

interface Props {
  question: string;
  options: QuizOption[];
  explanation?: string;
  onAnswer?: (answer: string, correct: boolean) => void;
  style?: "list" | "grid" | "either" | "rank" | "multi" | "scale";
}

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function TeachingQuiz({
  question,
  options,
  explanation,
  onAnswer,
  style = "list",
}: Props) {
  switch (style) {
    case "grid":
      return (
        <QuizGrid
          question={question}
          options={options}
          explanation={explanation}
          onAnswer={onAnswer}
        />
      );
    case "either":
      return (
        <QuizEither
          question={question}
          options={options}
          explanation={explanation}
          onAnswer={onAnswer}
        />
      );
    case "rank":
      return (
        <QuizRank
          question={question}
          options={options}
          explanation={explanation}
          onAnswer={onAnswer}
        />
      );
    case "multi":
      return (
        <QuizMulti
          question={question}
          options={options}
          explanation={explanation}
          onAnswer={onAnswer}
        />
      );
    case "scale":
      return (
        <QuizScale
          question={question}
          options={options}
          onAnswer={onAnswer}
        />
      );
    case "list":
    default:
      return (
        <QuizList
          question={question}
          options={options}
          explanation={explanation}
          onAnswer={onAnswer}
        />
      );
  }
}

/* --- LIST --- */
function QuizList({
  question,
  options,
  explanation,
  onAnswer,
}: Omit<Props, "style">) {
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [wrongFlash, setWrongFlash] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    if (reveal) return;
    const opt = options[idx];
    if (opt.correct) {
      setPicked(idx);
      setReveal(true);
      onAnswer?.(opt.label, true);
    } else {
      setWrongFlash(idx);
      setTimeout(() => {
        setWrongFlash(null);
        const correctIdx = options.findIndex((o) => o.correct);
        setPicked(correctIdx);
        setReveal(true);
        onAnswer?.(opt.label, false);
      }, 450);
    }
  };

  return (
    <div className="tc-quiz tc-quiz-list">
      <p className="tc-quiz-q">{question}</p>
      <div className="tc-list">
        {options.map((opt, i) => {
          const isCorrect = reveal && i === picked;
          const isWrong = wrongFlash === i;
          return (
            <button
              key={i}
              className={`tc-opt ${isCorrect ? "tc-correct" : ""} ${isWrong ? "tc-wrong" : ""}`}
              onClick={() => handlePick(i)}
              disabled={reveal}
            >
              <span className="tc-letter">{LETTERS[i]}</span>
              <span className="tc-txt">{opt.label}</span>
              <span className="tc-mark">{"\u2713"}</span>
            </button>
          );
        })}
      </div>
      {reveal && explanation && (
        <p className="tc-quiz-explanation">{explanation}</p>
      )}
    </div>
  );
}

/* --- GRID --- */
function QuizGrid({
  question,
  options,
  explanation,
  onAnswer,
}: Omit<Props, "style">) {
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [wrongFlash, setWrongFlash] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    if (reveal) return;
    const opt = options[idx];
    if (opt.correct) {
      setPicked(idx);
      setReveal(true);
      onAnswer?.(opt.label, true);
    } else {
      setWrongFlash(idx);
      setTimeout(() => {
        setWrongFlash(null);
        const correctIdx = options.findIndex((o) => o.correct);
        setPicked(correctIdx);
        setReveal(true);
        onAnswer?.(opt.label, false);
      }, 450);
    }
  };

  return (
    <div className="tc-quiz tc-quiz-grid">
      <p className="tc-quiz-q">{question}</p>
      <div className="tc-grid">
        {options.map((opt, i) => {
          const isCorrect = reveal && i === picked;
          const isWrong = wrongFlash === i;
          return (
            <button
              key={i}
              className={`tc-tile ${isCorrect ? "tc-correct" : ""} ${isWrong ? "tc-wrong" : ""}`}
              onClick={() => handlePick(i)}
              disabled={reveal}
            >
              <span className="tc-letter">{LETTERS[i]}</span>
              <span className="tc-txt">{opt.label}</span>
            </button>
          );
        })}
      </div>
      {reveal && explanation && (
        <p className="tc-quiz-explanation">{explanation}</p>
      )}
    </div>
  );
}

/* --- EITHER --- */
function QuizEither({
  question,
  options,
  explanation,
  onAnswer,
}: Omit<Props, "style">) {
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [wrongFlash, setWrongFlash] = useState<number | null>(null);

  // Use only first two options for the two-way choice
  const a = options[0];
  const b = options[1];

  const handlePick = (idx: number) => {
    if (reveal) return;
    const opt = options[idx];
    if (opt?.correct) {
      setPicked(idx);
      setReveal(true);
      onAnswer?.(opt.label, true);
    } else {
      setWrongFlash(idx);
      setTimeout(() => {
        setWrongFlash(null);
        const correctIdx = options.findIndex((o) => o.correct);
        setPicked(correctIdx);
        setReveal(true);
        onAnswer?.(opt?.label ?? "", false);
      }, 450);
    }
  };

  return (
    <div className="tc-quiz tc-quiz-either">
      <p className="tc-quiz-q">{question}</p>
      <div className="tc-either">
        <button
          className={`tc-side ${reveal && picked === 0 ? "tc-correct" : ""} ${wrongFlash === 0 ? "tc-wrong" : ""}`}
          onClick={() => handlePick(0)}
          disabled={reveal}
        >
          <span className="tc-ab">Option A</span>
          <span className="tc-body">{a?.label}</span>
        </button>
        <span className="tc-versus">vs</span>
        <button
          className={`tc-side ${reveal && picked === 1 ? "tc-correct" : ""} ${wrongFlash === 1 ? "tc-wrong" : ""}`}
          onClick={() => handlePick(1)}
          disabled={reveal}
        >
          <span className="tc-ab">Option B</span>
          <span className="tc-body">{b?.label}</span>
        </button>
      </div>
      {reveal && explanation && (
        <p className="tc-quiz-explanation">{explanation}</p>
      )}
    </div>
  );
}

/* --- RANK --- */
function QuizRank({
  question,
  options,
  explanation,
  onAnswer,
}: Omit<Props, "style">) {
  // Correct order = order of options as given (options with `correct: true` ignored —
  // full list defines sequence). To make the student reorder, we shuffle on mount.
  const correctOrder = options.map((o) => o.label);

  const [order, setOrder] = useState<string[]>(() => {
    const arr = [...correctOrder];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Safety: if randomization matches original, swap first two
    if (arr.length > 1 && arr.every((v, i) => v === correctOrder[i])) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  });
  const [checked, setChecked] = useState<"idle" | "correct" | "wrong">("idle");
  const dragIdx = useRef<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  const handleDragStart = (i: number) => {
    dragIdx.current = i;
  };
  const handleDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    if (dragIdx.current === i) return;
    setOverIdx(i);
  };
  const handleDragLeave = () => setOverIdx(null);
  const handleDrop = (i: number) => {
    if (dragIdx.current === null || dragIdx.current === i) {
      setOverIdx(null);
      return;
    }
    const next = [...order];
    const [moved] = next.splice(dragIdx.current, 1);
    next.splice(i, 0, moved);
    setOrder(next);
    setOverIdx(null);
    dragIdx.current = null;
  };
  const handleDragEnd = () => {
    dragIdx.current = null;
    setOverIdx(null);
  };

  const handleCheck = () => {
    const isCorrect = order.every((v, i) => v === correctOrder[i]);
    if (isCorrect) {
      setChecked("correct");
      onAnswer?.(order.join(","), true);
    } else {
      setChecked("wrong");
      setTimeout(() => setChecked("idle"), 520);
      onAnswer?.(order.join(","), false);
    }
  };

  return (
    <div className="tc-quiz tc-quiz-rank">
      <p className="tc-quiz-q">{question}</p>
      <div className={`tc-rank ${checked === "correct" ? "tc-correct" : ""} ${checked === "wrong" ? "tc-wrong" : ""}`}>
        {order.map((label, i) => (
          <div
            key={label}
            className={`tc-rank-row ${overIdx === i ? "tc-over" : ""} ${dragIdx.current === i ? "tc-dragging" : ""}`}
            draggable={checked !== "correct"}
            onDragStart={() => handleDragStart(i)}
            onDragOver={(e) => handleDragOver(e, i)}
            onDragLeave={handleDragLeave}
            onDrop={() => handleDrop(i)}
            onDragEnd={handleDragEnd}
          >
            <span className="tc-num">{i + 1}</span>
            <span className="tc-txt">{label}</span>
            <span className="tc-grip" aria-hidden="true">{"\u22EE\u22EE"}</span>
          </div>
        ))}
      </div>
      {checked !== "correct" && (
        <button className="tc-rank-check" onClick={handleCheck}>
          Check order
        </button>
      )}
      {checked === "correct" && explanation && (
        <p className="tc-quiz-explanation">{explanation}</p>
      )}
    </div>
  );
}

/* --- MULTI --- */
function QuizMulti({
  question,
  options,
  explanation,
  onAnswer,
}: Omit<Props, "style">) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);

  const togglePick = (i: number) => {
    if (checked) return;
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const handleCheck = () => {
    setChecked(true);
    const pickedLabels = options.filter((_, i) => picked.has(i)).map((o) => o.label);
    const correctIdxs = new Set(
      options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0),
    );
    const allCorrectPicked = [...correctIdxs].every((i) => picked.has(i));
    const noWrongPicked = [...picked].every((i) => options[i].correct);
    const isCorrect = allCorrectPicked && noWrongPicked;
    onAnswer?.(pickedLabels.join(","), isCorrect);
  };

  return (
    <div className="tc-quiz tc-quiz-multi">
      <p className="tc-quiz-q">{question}</p>
      <div className="tc-multi">
        {options.map((opt, i) => {
          const isPicked = picked.has(i);
          const isCorrectShown = checked && isPicked && opt.correct;
          const isMissed = checked && !isPicked && opt.correct;
          return (
            <button
              key={i}
              className={`tc-opt ${isPicked ? "tc-picked" : ""} ${isCorrectShown ? "tc-correct" : ""} ${isMissed ? "tc-missed" : ""}`}
              onClick={() => togglePick(i)}
              disabled={checked}
            >
              <span className="tc-box" />
              <span className="tc-txt">{opt.label}</span>
            </button>
          );
        })}
      </div>
      {!checked && (
        <button
          className="tc-multi-check"
          onClick={handleCheck}
          disabled={picked.size === 0}
        >
          Check answers
        </button>
      )}
      {checked && explanation && (
        <p className="tc-quiz-explanation">{explanation}</p>
      )}
    </div>
  );
}

/* --- SCALE --- */
function QuizScale({
  question,
  onAnswer,
}: Omit<Props, "style" | "explanation">) {
  const [picked, setPicked] = useState<number | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    if (picked !== null && !firedRef.current) {
      firedRef.current = true;
      onAnswer?.(`scale:${picked}`, true);
    }
  }, [picked, onAnswer]);

  return (
    <div className="tc-quiz tc-quiz-scale">
      <p className="tc-quiz-q">{question}</p>
      <div className="tc-scale">
        <div className="tc-bar">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={`tc-step ${picked === n ? "tc-picked" : ""}`}
              onClick={() => setPicked(n)}
            >
              <span className="tc-v">{n}</span>
              {n === 1 && <span className="tc-lbl">Not yet</span>}
              {n === 5 && <span className="tc-lbl">Got it</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
