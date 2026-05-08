import { useState } from "react";
import "./teaching.css";

interface Props {
  front: string;
  back: string;
}

export function TeachingFlashcard({ front, back }: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`teaching-flashcard ${flipped ? "flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setFlipped((f) => !f);
      }}
    >
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <span className="flashcard-label">Q</span>
          <p>{front}</p>
        </div>
        <div className="flashcard-back">
          <span className="flashcard-label">A</span>
          <p>{back}</p>
        </div>
      </div>
      <div className="flashcard-hint">Click to flip</div>
    </div>
  );
}
