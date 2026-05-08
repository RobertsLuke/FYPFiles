import { useState, useCallback, useRef } from "react";
import "./teaching.css";

interface MatchPair {
  left: string;
  right: string;
}

interface Props {
  pairs: MatchPair[];
  onAnswer?: (answer: string, correct: boolean) => void;
  onComplete?: () => void;
}

export function TeachingDragMatch({ pairs, onAnswer, onComplete }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Map<number, number>>(new Map());
  const [checked, setChecked] = useState(false);
  const [dragOverTarget, setDragOverTarget] = useState<number | null>(null);
  const dragItem = useRef<number | null>(null);

  const [shuffledRight] = useState(() => {
    const indices = pairs.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  });

  const handleLeftClick = useCallback(
    (idx: number) => {
      if (checked) return;
      setSelectedLeft((prev) => (prev === idx ? null : idx));
    },
    [checked],
  );

  const handleRightClick = useCallback(
    (rightIdx: number) => {
      if (checked || selectedLeft === null) return;
      setMatches((prev) => {
        const next = new Map(prev);
        next.set(selectedLeft, rightIdx);
        return next;
      });
      setSelectedLeft(null);
    },
    [checked, selectedLeft],
  );

  const handleDragStart = useCallback(
    (e: React.DragEvent, idx: number) => {
      if (checked) return;
      dragItem.current = idx;
      setSelectedLeft(idx);
      e.dataTransfer.effectAllowed = "move";
    },
    [checked],
  );

  const handleDragOver = useCallback((e: React.DragEvent, displayIdx: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverTarget(displayIdx);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverTarget(null);
  }, []);

  const handleDrop = useCallback(
    (rightIdx: number) => {
      if (checked || dragItem.current === null) return;
      setMatches((prev) => {
        const next = new Map(prev);
        next.set(dragItem.current!, rightIdx);
        return next;
      });
      setSelectedLeft(null);
      setDragOverTarget(null);
      dragItem.current = null;
    },
    [checked],
  );

  const handleDragEnd = useCallback(() => {
    setDragOverTarget(null);
    dragItem.current = null;
  }, []);

  const handleCheck = () => {
    setChecked(true);
    const allCorrect = pairs.every((_, i) => {
      const matchedRight = matches.get(i);
      if (matchedRight === undefined) return false;
      return shuffledRight[matchedRight] === i;
    });
    const matchSummary = pairs
      .map((p, i) => {
        const matchedRight = matches.get(i);
        const target = matchedRight !== undefined ? pairs[shuffledRight[matchedRight]].right : "unmatched";
        return `${p.left} → ${target}`;
      })
      .join(", ");
    onAnswer?.(matchSummary, allCorrect);
    onComplete?.();
  };

  const isCorrect = (leftIdx: number): boolean | null => {
    if (!checked) return null;
    const matchedRight = matches.get(leftIdx);
    if (matchedRight === undefined) return false;
    return shuffledRight[matchedRight] === leftIdx;
  };

  const getMatchLabel = (leftIdx: number): string | null => {
    const matchedRight = matches.get(leftIdx);
    if (matchedRight === undefined) return null;
    return pairs[shuffledRight[matchedRight]].right;
  };

  const isRightTaken = (displayIdx: number): boolean =>
    [...matches.values()].includes(displayIdx);

  const allCorrect =
    checked && pairs.every((_, i) => isCorrect(i) === true);

  return (
    <div className="teaching-drag-match">
      <div className="match-instructions">
        {!checked && "Drag items from the left onto their match on the right"}
      </div>
      <div className="match-columns">
        <div className="match-column left">
          {pairs.map((pair, i) => {
            const matchLabel = getMatchLabel(i);
            return (
              <div
                key={i}
                className={`match-item draggable ${selectedLeft === i ? "selected" : ""} ${
                  checked ? (isCorrect(i) ? "correct" : "incorrect") : ""
                } ${matchLabel && !checked ? "locked" : ""}`}
                onClick={() => handleLeftClick(i)}
                draggable={!checked}
                onDragStart={(e) => handleDragStart(e, i)}
                onDragEnd={handleDragEnd}
              >
                <span className="match-item-text">{pair.left}</span>
                {matchLabel && !checked && (
                  <span className="match-locked-label">&rarr; {matchLabel}</span>
                )}
              </div>
            );
          })}
        </div>
        <div className="match-divider" />
        <div className="match-column right">
          {shuffledRight.map((origIdx, displayIdx) => {
            const taken = isRightTaken(displayIdx);
            return (
              <div
                key={displayIdx}
                className={`match-item drop-target ${taken ? "taken" : ""} ${
                  dragOverTarget === displayIdx ? "drag-hover" : ""
                } ${!checked && selectedLeft !== null ? "accepting" : ""}`}
                onClick={() => handleRightClick(displayIdx)}
                onDragOver={(e) => handleDragOver(e, displayIdx)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop(displayIdx)}
              >
                {pairs[origIdx].right}
              </div>
            );
          })}
        </div>
      </div>
      {!checked && (
        <button
          className="match-check"
          onClick={handleCheck}
          disabled={matches.size < pairs.length}
        >
          Check Matches
        </button>
      )}
      {checked && (
        <p className={`match-feedback ${allCorrect ? "correct" : "incorrect"}`}>
          {allCorrect ? "All matched correctly!" : "Some matches are incorrect."}
        </p>
      )}
    </div>
  );
}
