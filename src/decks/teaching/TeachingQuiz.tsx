import { useState } from "react";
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
  onComplete?: () => void;
}

export function TeachingQuiz({ question, options, explanation, onAnswer, onComplete }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    const isCorrect = options[selected]?.correct ?? false;
    onAnswer?.(options[selected].label, isCorrect);
    onComplete?.();
  };

  const isCorrect = selected !== null && options[selected]?.correct;

  return (
    <div className="teaching-quiz">
      <p className="quiz-question">{question}</p>
      <div className="quiz-options">
        {options.map((opt, i) => (
          <button
            key={i}
            className={`quiz-option ${selected === i ? "selected" : ""} ${
              submitted
                ? opt.correct
                  ? "correct"
                  : selected === i
                    ? "incorrect"
                    : ""
                : ""
            }`}
            onClick={() => handleSelect(i)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {!submitted && (
        <button
          className="quiz-submit"
          onClick={handleSubmit}
          disabled={selected === null}
        >
          Check
        </button>
      )}
      {submitted && (
        <div className={`quiz-feedback ${isCorrect ? "correct" : "incorrect"}`}>
          <p>{isCorrect ? "Correct!" : "Not quite."}</p>
          {explanation && <p className="quiz-explanation">{explanation}</p>}
        </div>
      )}
    </div>
  );
}
