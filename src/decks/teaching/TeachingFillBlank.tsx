import { useState } from "react";
import { fuzzyMatch } from "../fuzzy-match";
import "./teaching.css";

interface Props {
  sentence: string;
  correctAnswer: string;
  hint?: string;
  onAnswer?: (answer: string, correct: boolean) => void;
  onComplete?: () => void;
}

export function TeachingFillBlank({ sentence, correctAnswer, hint, onAnswer, onComplete }: Props) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const parts = sentence.split("___");

  const handleSubmit = () => {
    const correct = fuzzyMatch(answer, correctAnswer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer?.(answer.trim(), correct);
    onComplete?.();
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
