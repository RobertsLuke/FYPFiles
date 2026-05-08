import { useState, useRef, useEffect, useCallback, useLayoutEffect } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface MatchPair {
  left: string;
  right: string;
}

interface Props {
  pairs: MatchPair[];
  onAnswer?: (answer: string, correct: boolean) => void;
  style?: "drop" | "link" | "pair" | "sort";
}

export function TeachingDragMatch({ pairs, onAnswer, style = "drop" }: Props) {
  switch (style) {
    case "link":
      return <DragMatchLink pairs={pairs} onAnswer={onAnswer} />;
    case "pair":
      return <DragMatchPair pairs={pairs} onAnswer={onAnswer} />;
    case "sort":
      return <DragMatchSort pairs={pairs} onAnswer={onAnswer} />;
    case "drop":
    default:
      return <DragMatchDrop pairs={pairs} onAnswer={onAnswer} />;
  }
}

function shuffleIndices(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure non-identity when possible
  if (n > 1 && arr.every((v, i) => v === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

/* --- DROP: drag pills from pool into labelled slots --- */
function DragMatchDrop({ pairs, onAnswer }: { pairs: MatchPair[]; onAnswer?: Props["onAnswer"] }) {
  const [filled, setFilled] = useState<(string | null)[]>(() => pairs.map(() => null));
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [draggingVal, setDraggingVal] = useState<string | null>(null);
  const dragVal = useRef<string | null>(null);
  const firedRef = useRef(false);

  // Shuffled pool so pills don't sit next to their slot
  const [poolOrder] = useState(() => shuffleIndices(pairs.length));

  const matchedCount = filled.filter((v) => v !== null).length;

  useEffect(() => {
    if (matchedCount === pairs.length && !firedRef.current) {
      firedRef.current = true;
      const summary = pairs.map((p) => `${p.left} -> ${p.right}`).join(", ");
      onAnswer?.(summary, true);
    }
  }, [matchedCount, pairs, onAnswer]);

  const handleDragStart = (e: React.DragEvent, val: string) => {
    dragVal.current = val;
    setDraggingVal(val);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", val);
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    if (filled[idx] !== null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setOverIdx(idx);
  };

  const handleDragLeave = () => setOverIdx(null);

  const handleDrop = (idx: number) => {
    setOverIdx(null);
    const val = dragVal.current;
    dragVal.current = null;
    setDraggingVal(null);
    if (val === null || filled[idx] !== null) return;
    if (pairs[idx].right === val) {
      setFilled((prev) => prev.map((v, i) => (i === idx ? val : v)));
    } else {
      setWrongIdx(idx);
      setTimeout(() => setWrongIdx(null), 500);
    }
  };

  const placedVals = new Set(filled.filter((v): v is string => v !== null));
  const p = usePlayOnMount("tc-dm");

  return (
    <div className={`${p.className} tc-dm-drop`} ref={p.ref}>
      <div className="tc-dm-rows">
        {pairs.map((pair, i) => {
          const isFilled = filled[i] !== null;
          const isOver = overIdx === i;
          const isWrong = wrongIdx === i;
          return (
            <div key={i} className="tc-dm-row">
              <span className="tc-dm-term">{pair.left}</span>
              <span className="tc-dm-arr">resolves to</span>
              <div
                className={`tc-dm-slot ${isFilled ? "tc-filled" : ""} ${isOver ? "tc-over" : ""} ${isWrong ? "tc-wrong" : ""}`}
                onDragOver={(e) => handleDragOver(e, i)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop(i)}
              >
                {isFilled ? filled[i] : "drop here"}
              </div>
            </div>
          );
        })}
      </div>
      <div className="tc-dm-pool">
        {poolOrder.map((origIdx) => {
          const val = pairs[origIdx].right;
          const placed = placedVals.has(val);
          const isDragging = draggingVal === val;
          return (
            <button
              key={origIdx}
              type="button"
              className={`tc-dm-pill ${placed ? "tc-placed" : ""} ${isDragging ? "tc-dragging" : ""}`}
              draggable={!placed}
              onDragStart={(e) => handleDragStart(e, val)}
              onDragEnd={() => {
                dragVal.current = null;
                setDraggingVal(null);
              }}
            >
              {val}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* --- LINK: tap left, tap right; draw curves between matches --- */
function DragMatchLink({ pairs, onAnswer }: { pairs: MatchPair[]; onAnswer?: Props["onAnswer"] }) {
  const [rightOrder] = useState(() => shuffleIndices(pairs.length));
  const [selected, setSelected] = useState<{ side: "l" | "r"; idx: number } | null>(null);
  const [paired, setPaired] = useState<Map<number, number>>(new Map()); // leftIdx -> rightDisplayIdx
  const [shakeKey, setShakeKey] = useState(0);
  const [shakeLeft, setShakeLeft] = useState<number | null>(null);
  const [shakeRight, setShakeRight] = useState<number | null>(null);
  const firedRef = useRef(false);

  const areaRef = useRef<HTMLDivElement | null>(null);
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<{ key: string; d: string }[]>([]);

  const recomputePaths = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    const ar = area.getBoundingClientRect();
    const next: { key: string; d: string }[] = [];
    paired.forEach((rightDisplay, leftIdx) => {
      const l = leftRefs.current[leftIdx]?.querySelector(".tc-dm-dot");
      const r = rightRefs.current[rightDisplay]?.querySelector(".tc-dm-dot");
      if (!l || !r) return;
      const lr = l.getBoundingClientRect();
      const rr = r.getBoundingClientRect();
      const lx = lr.left + lr.width / 2 - ar.left;
      const ly = lr.top + lr.height / 2 - ar.top;
      const rx = rr.left + rr.width / 2 - ar.left;
      const ry = rr.top + rr.height / 2 - ar.top;
      const dx = Math.max(40, (rx - lx) * 0.45);
      next.push({
        key: `${leftIdx}->${rightDisplay}`,
        d: `M ${lx} ${ly} C ${lx + dx} ${ly}, ${rx - dx} ${ry}, ${rx} ${ry}`,
      });
    });
    setPaths(next);
  }, [paired]);

  useLayoutEffect(() => {
    recomputePaths();
  }, [recomputePaths]);

  useEffect(() => {
    const onResize = () => recomputePaths();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [recomputePaths]);

  useEffect(() => {
    if (paired.size === pairs.length && !firedRef.current) {
      firedRef.current = true;
      const summary = pairs.map((p) => `${p.left} -> ${p.right}`).join(", ");
      onAnswer?.(summary, true);
    }
  }, [paired, pairs, onAnswer]);

  // Length-aware draw-in animation: only fires once per path (when its node is first mounted).
  const pathRefCallback = useCallback((node: SVGPathElement | null) => {
    if (!node || node.dataset.animated === "true") return;
    node.dataset.animated = "true";
    const len = node.getTotalLength();
    node.style.strokeDasharray = String(len);
    node.style.strokeDashoffset = String(len);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        node.style.transition = "stroke-dashoffset 0.5s cubic-bezier(.4,0,.2,1)";
        node.style.strokeDashoffset = "0";
      });
    });
  }, []);

  const handleNodeClick = (side: "l" | "r", idx: number) => {
    // Left idx is original, right idx is display index
    const leftPaired = side === "l" && [...paired.keys()].includes(idx);
    const rightPaired = side === "r" && [...paired.values()].includes(idx);
    if (leftPaired || rightPaired) return;

    if (!selected) {
      setSelected({ side, idx });
      return;
    }
    if (selected.side === side && selected.idx === idx) {
      setSelected(null);
      return;
    }
    if (selected.side === side) {
      setSelected({ side, idx });
      return;
    }

    const leftIdx = selected.side === "l" ? selected.idx : idx;
    const rightDisplay = selected.side === "r" ? selected.idx : idx;
    const rightOrig = rightOrder[rightDisplay];
    if (leftIdx === rightOrig) {
      setPaired((prev) => {
        const next = new Map(prev);
        next.set(leftIdx, rightDisplay);
        return next;
      });
    } else {
      setShakeLeft(leftIdx);
      setShakeRight(rightDisplay);
      setShakeKey((k) => k + 1);
      setTimeout(() => {
        setShakeLeft(null);
        setShakeRight(null);
      }, 320);
    }
    setSelected(null);
  };

  const p = usePlayOnMount("tc-dm");

  return (
    <div className={`${p.className} tc-dm-link`}>
      <div className="tc-dm-link-area" ref={areaRef}>
        <div className="tc-dm-link-cols">
          <div className="tc-dm-link-col tc-l">
            {pairs.map((pair, i) => {
              const isSelected = selected?.side === "l" && selected.idx === i;
              const isPaired = [...paired.keys()].includes(i);
              const isShake = shakeLeft === i;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    leftRefs.current[i] = el;
                  }}
                  className={`tc-dm-node ${isSelected ? "tc-selected" : ""} ${isPaired ? "tc-paired" : ""} ${isShake ? "tc-shake" : ""}`}
                  data-shake={isShake ? shakeKey : undefined}
                  onClick={() => handleNodeClick("l", i)}
                >
                  <span>{pair.left}</span>
                  <span className="tc-dm-dot" />
                </div>
              );
            })}
          </div>
          <div className="tc-dm-link-col tc-r">
            {rightOrder.map((origIdx, displayIdx) => {
              const isSelected = selected?.side === "r" && selected.idx === displayIdx;
              const isPaired = [...paired.values()].includes(displayIdx);
              const isShake = shakeRight === displayIdx;
              return (
                <div
                  key={displayIdx}
                  ref={(el) => {
                    rightRefs.current[displayIdx] = el;
                  }}
                  className={`tc-dm-node ${isSelected ? "tc-selected" : ""} ${isPaired ? "tc-paired" : ""} ${isShake ? "tc-shake" : ""}`}
                  data-shake={isShake ? shakeKey : undefined}
                  onClick={() => handleNodeClick("r", displayIdx)}
                >
                  <span className="tc-dm-dot" />
                  <span>{pairs[origIdx].right}</span>
                </div>
              );
            })}
          </div>
        </div>
        <svg className="tc-dm-links" aria-hidden="true">
          {paths.map((p) => (
            <path key={p.key} d={p.d} ref={pathRefCallback} />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* --- PAIR: tap-to-pair two columns --- */
function DragMatchPair({ pairs, onAnswer }: { pairs: MatchPair[]; onAnswer?: Props["onAnswer"] }) {
  const [rightOrder] = useState(() => shuffleIndices(pairs.length));
  const [selected, setSelected] = useState<{ side: "l" | "r"; idx: number } | null>(null);
  const [paired, setPaired] = useState<Map<number, number>>(new Map()); // leftIdx -> rightOrigIdx
  const [shakeLeft, setShakeLeft] = useState<number | null>(null);
  const [shakeRightDisplay, setShakeRightDisplay] = useState<number | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    if (paired.size === pairs.length && !firedRef.current) {
      firedRef.current = true;
      const summary = pairs.map((p) => `${p.left} -> ${p.right}`).join(", ");
      onAnswer?.(summary, true);
    }
  }, [paired, pairs, onAnswer]);

  const handleClick = (side: "l" | "r", idx: number) => {
    // For left, idx is original; for right, idx is display index
    const leftPaired = side === "l" && [...paired.keys()].includes(idx);
    const rightPaired = side === "r" && [...paired.values()].includes(rightOrder[idx]);
    if (leftPaired || rightPaired) return;

    if (!selected) {
      setSelected({ side, idx });
      return;
    }
    if (selected.side === side && selected.idx === idx) {
      setSelected(null);
      return;
    }
    if (selected.side === side) {
      setSelected({ side, idx });
      return;
    }

    const leftIdx = selected.side === "l" ? selected.idx : idx;
    const rightDisplay = selected.side === "r" ? selected.idx : idx;
    const rightOrig = rightOrder[rightDisplay];
    if (leftIdx === rightOrig) {
      setPaired((prev) => {
        const next = new Map(prev);
        next.set(leftIdx, rightOrig);
        return next;
      });
    } else {
      setShakeLeft(leftIdx);
      setShakeRightDisplay(rightDisplay);
      setTimeout(() => {
        setShakeLeft(null);
        setShakeRightDisplay(null);
      }, 420);
    }
    setSelected(null);
  };

  const p = usePlayOnMount("tc-dm");

  return (
    <div className={`${p.className} tc-dm-pair`} ref={p.ref}>
      <div className="tc-dm-pair-grid">
        <div className="tc-dm-pair-col">
          <h5 className="tc-dm-pair-head">Term</h5>
          {pairs.map((pair, i) => {
            const isSelected = selected?.side === "l" && selected.idx === i;
            const isPaired = [...paired.keys()].includes(i);
            const isShake = shakeLeft === i;
            return (
              <div
                key={i}
                className={`tc-dm-chip ${isSelected ? "tc-selected" : ""} ${isPaired ? "tc-paired" : ""} ${isShake ? "tc-shake" : ""}`}
                onClick={() => handleClick("l", i)}
              >
                {pair.left}
              </div>
            );
          })}
        </div>
        <div className="tc-dm-pair-col">
          <h5 className="tc-dm-pair-head">Match</h5>
          {rightOrder.map((origIdx, displayIdx) => {
            const isSelected = selected?.side === "r" && selected.idx === displayIdx;
            const isPaired = [...paired.values()].includes(origIdx);
            const isShake = shakeRightDisplay === displayIdx;
            return (
              <div
                key={displayIdx}
                className={`tc-dm-chip ${isSelected ? "tc-selected" : ""} ${isPaired ? "tc-paired" : ""} ${isShake ? "tc-shake" : ""}`}
                onClick={() => handleClick("r", displayIdx)}
              >
                {pairs[origIdx].right}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* --- SORT: drag cards into category bins --- */
function DragMatchSort({ pairs, onAnswer }: { pairs: MatchPair[]; onAnswer?: Props["onAnswer"] }) {
  // Bin label = pair.right (unique values)
  const bins = Array.from(new Set(pairs.map((p) => p.right)));
  const needsByBin: Record<string, number> = {};
  bins.forEach((b) => {
    needsByBin[b] = pairs.filter((p) => p.right === b).length;
  });

  const [placed, setPlaced] = useState<Record<string, string[]>>(() => {
    const o: Record<string, string[]> = {};
    bins.forEach((b) => {
      o[b] = [];
    });
    return o;
  });
  const [overBin, setOverBin] = useState<string | null>(null);
  const [shakeBin, setShakeBin] = useState<string | null>(null);
  const [draggingCard, setDraggingCard] = useState<string | null>(null);
  const dragCard = useRef<{ label: string; correctBin: string } | null>(null);
  const firedRef = useRef(false);

  const totalPlaced = Object.values(placed).reduce((acc, arr) => acc + arr.length, 0);

  useEffect(() => {
    if (totalPlaced === pairs.length && !firedRef.current) {
      firedRef.current = true;
      const summary = bins
        .map((b) => `${b}: ${placed[b].join("|")}`)
        .join(" ; ");
      onAnswer?.(summary, true);
    }
  }, [totalPlaced, pairs.length, placed, bins, onAnswer]);

  const placedSet = new Set(
    Object.values(placed).flatMap((arr) => arr),
  );
  const p = usePlayOnMount("tc-dm");

  return (
    <div className={`${p.className} tc-dm-sort`} ref={p.ref}>
      <div className="tc-dm-sort-pool">
        {pairs.map((pair, i) => {
          const isPlaced = placedSet.has(pair.left);
          const isDragging = draggingCard === pair.left;
          return (
            <div
              key={i}
              className={`tc-dm-sort-card ${isPlaced ? "tc-placed" : ""} ${isDragging ? "tc-dragging" : ""}`}
              draggable={!isPlaced}
              onDragStart={(e) => {
                dragCard.current = { label: pair.left, correctBin: pair.right };
                setDraggingCard(pair.left);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", pair.left);
              }}
              onDragEnd={() => {
                dragCard.current = null;
                setDraggingCard(null);
              }}
            >
              {pair.left}
            </div>
          );
        })}
      </div>
      <div className="tc-dm-sort-bins">
        {bins.map((b) => {
          const need = needsByBin[b];
          const got = placed[b].length;
          const isFull = got === need;
          const isOver = overBin === b;
          const isShake = shakeBin === b;
          return (
            <div
              key={b}
              className={`tc-dm-sort-bin ${isFull ? "tc-full" : ""} ${isOver ? "tc-over" : ""} ${isShake ? "tc-shake" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setOverBin(b);
              }}
              onDragLeave={() => setOverBin(null)}
              onDrop={() => {
                setOverBin(null);
                const card = dragCard.current;
                dragCard.current = null;
                if (!card) return;
                if (card.correctBin === b) {
                  setPlaced((prev) => ({
                    ...prev,
                    [b]: [...prev[b], card.label],
                  }));
                } else {
                  setShakeBin(b);
                  setTimeout(() => setShakeBin(null), 320);
                }
              }}
            >
              <div className="tc-dm-sort-head">
                <span>{b}</span>
                <span className="tc-dm-sort-count">
                  {got} / {need}
                </span>
              </div>
              {placed[b].map((label, i) => (
                <div key={i} className="tc-dm-sort-drop">
                  {label}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
