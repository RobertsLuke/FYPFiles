import { useState } from "react";
import "../rating.css";

interface Props {
  onRate: (rating: number) => void;
}

const labels = ["No clue", "Hard", "Okay", "Good", "Easy"];

export function SelfRating({ onRate }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleRate = (n: number) => {
    setSelected(n);
    onRate(n);
  };

  return (
    <div className="self-rating">
      <p className="rating-prompt">How well did you know this?</p>
      <div className="rating-buttons">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className={`rating-btn ${selected === n ? "selected" : ""} rating-${n}`}
            onClick={() => handleRate(n)}
            disabled={selected !== null}
            title={labels[n - 1]}
          >
            <span className="rating-number">{n}</span>
            <span className="rating-label">{labels[n - 1]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
