import { useState } from "react";
import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";
import "../card.css";

interface Props {
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function ShortAnswerCard({ question, answer, onRate }: Props) {
  const [userAnswer, setUserAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const variant: CardVariantDef = {
    variantType: "short-answer",
    behavior: "two-sided",
    front: { text: question },
    back: { text: answer },
  };

  if (!submitted) {
    return (
      <div className="deck-card two-sided" style={{ "--idle-rotation": "0deg" } as React.CSSProperties}>
        <div className="card-inner">
          <div className="card-face card-face-front">
            <p className="card-text">{question}</p>
            <div className="short-answer-input">
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your answer..."
                className="short-answer-textarea"
                rows={3}
              />
              <button
                className="short-answer-submit"
                onClick={() => setSubmitted(true)}
                disabled={!userAnswer.trim()}
              >
                Reveal Answer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
