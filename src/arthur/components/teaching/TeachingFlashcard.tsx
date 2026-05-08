import { useMemo, useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface Card {
  front: string;
  back: string;
}

interface Props {
  front?: string;
  back?: string;
  cards?: Card[];
}

export function TeachingFlashcard({ front, back, cards }: Props) {
  const deck = useMemo<Card[]>(() => {
    if (cards && cards.length > 0) return cards;
    return [{ front: front ?? "", back: back ?? "" }];
  }, [front, back, cards]);

  const hasDeck = Boolean(cards && cards.length > 1);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const p = usePlayOnMount("tc-flash");

  const current = deck[Math.min(idx, deck.length - 1)] ?? { front: "", back: "" };

  const flip = () => setFlipped((f) => !f);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlipped(false);
    setIdx((i) => (i - 1 + deck.length) % deck.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlipped(false);
    setIdx((i) => (i + 1) % deck.length);
  };

  return (
    <div className={p.className} ref={p.ref}>
      <div
        className={`tc-flash-card ${flipped ? "tc-flash-flip" : ""}`}
        onClick={flip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          }
        }}
      >
        <div className="tc-flash-inner">
          <div className="tc-flash-face tc-flash-front">
            <div className="tc-flash-main">{current.front}</div>
            <div className="tc-flash-hint">{"Tap to flip \u2192"}</div>
          </div>
          <div className="tc-flash-face tc-flash-back">
            <div className="tc-flash-main">{current.back}</div>
            <div className="tc-flash-hint">{"Got it \u2713 \u00B7 tap to flip back"}</div>
          </div>
        </div>
      </div>

      {hasDeck && (
        <div className="tc-flash-nav">
          <button type="button" className="tc-flash-nav-btn" onClick={goPrev} aria-label="Previous card">
            {"\u2039"}
          </button>
          <span className="tc-flash-nav-lbl">
            Card <span className="tc-flash-nav-n">{idx + 1}</span> of {deck.length}
          </span>
          <button type="button" className="tc-flash-nav-btn" onClick={goNext} aria-label="Next card">
            {"\u203A"}
          </button>
        </div>
      )}
    </div>
  );
}
