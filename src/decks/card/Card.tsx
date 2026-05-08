import { useState, useMemo } from "react";
import { CardFront } from "./CardFront";
import { CardBack } from "./CardBack";
import { SelfRating } from "./SelfRating";
import type { CardVariantDef } from "./types";
import "../card.css";

interface Props {
  variant: CardVariantDef;
  onRate?: (rating: number) => void;
  /** Extra props passed to the front component (e.g. onComplete for interactive cards) */
  frontComponentProps?: Record<string, unknown>;
  /** Override rotation for showcase display */
  rotation?: number;
}

export function Card({ variant, onRate, frontComponentProps, rotation }: Props) {
  const [flipped, setFlipped] = useState(false);
  const [interactionComplete, setInteractionComplete] = useState(false);

  const isTwoSided = variant.behavior === "two-sided";

  const idleRotation = useMemo(
    () => rotation ?? (Math.random() * 2 - 1),
    [rotation],
  );

  const handleFlip = () => {
    if (!isTwoSided) return;
    if (!flipped) setFlipped(true);
  };

  const handleComplete = () => {
    setInteractionComplete(true);
  };

  const handleRate = (rating: number) => {
    onRate?.(rating);
  };

  const mergedFrontProps = {
    ...frontComponentProps,
    onComplete: handleComplete,
  };

  return (
    <div
      className={`deck-card ${isTwoSided ? "two-sided" : "single-sided"} ${flipped ? "flipped" : ""}`}
      style={{ "--idle-rotation": `${idleRotation}deg` } as React.CSSProperties}
      onClick={isTwoSided && !flipped ? handleFlip : undefined}
    >
      <div className="card-inner">
        {/* Front face */}
        <div className="card-face card-face-front">
          <CardFront
            content={variant.front}
            componentProps={isTwoSided ? undefined : mergedFrontProps}
          />
          {/* Single-sided: show rating after interaction */}
          {!isTwoSided && interactionComplete && (
            <div className="card-inline-rating">
              <SelfRating onRate={handleRate} />
            </div>
          )}
          {/* Two-sided: show tap hint */}
          {isTwoSided && !flipped && (
            <div className="card-flip-hint">Tap to reveal</div>
          )}
        </div>

        {/* Back face (two-sided only) */}
        {isTwoSided && variant.back && (
          <div className="card-face card-face-back">
            <CardBack content={variant.back} onRate={handleRate} />
          </div>
        )}
      </div>
    </div>
  );
}
