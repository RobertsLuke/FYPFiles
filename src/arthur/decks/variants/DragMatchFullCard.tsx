import { useState } from "react";
import { TeachingDragMatch } from "../../components/teaching/TeachingDragMatch";
import { SelfRating } from "../card/SelfRating";
import "../card.css";
import "../drag-match-full.css";

interface MatchPair {
  left: string;
  right: string;
}

interface Props {
  pairs: MatchPair[];
  onRate?: (rating: number) => void;
}

export function DragMatchFullCard({ pairs, onRate }: Props) {
  const [complete, setComplete] = useState(false);

  return (
    <div className="deck-card single-sided drag-match-full" style={{ "--idle-rotation": "0deg" } as React.CSSProperties}>
      <div className="card-inner">
        <div className="card-face card-face-front">
          <div className="dmf-body">
            <TeachingDragMatch pairs={pairs} onAnswer={() => setComplete(true)} />
          </div>
          {complete && (
            <div className="dmf-rating">
              <SelfRating onRate={(r) => onRate?.(r)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
