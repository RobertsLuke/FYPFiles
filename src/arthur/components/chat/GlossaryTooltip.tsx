import { useState, useRef, useCallback } from "react";

interface Props {
  term: string;
  definition: string;
  children: React.ReactNode;
}

interface TooltipPos {
  top: number;
  left: number;
  above: boolean;
}

export function GlossaryTooltip({ term, definition, children }: Props) {
  const [pos, setPos] = useState<TooltipPos | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);

  const show = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const above = rect.top > 80;
    const rawLeft = rect.left + rect.width / 2;
    const estHalfWidth = Math.min(140, (window.innerWidth - 32) / 2);
    const clampedLeft = Math.max(
      estHalfWidth + 8,
      Math.min(rawLeft, window.innerWidth - estHalfWidth - 8),
    );
    setPos({
      left: clampedLeft,
      top: above ? rect.top - 6 : rect.bottom + 6,
      above,
    });
  }, []);

  const hide = useCallback(() => setPos(null), []);

  return (
    <span
      className="glossary-term-wrapper"
      ref={triggerRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      tabIndex={0}
      role="button"
      aria-describedby={pos ? `glossary-tip-${term}` : undefined}
    >
      <span className="glossary-term-trigger">{children}</span>
      {pos && (
        <span
          className="glossary-tooltip"
          id={`glossary-tip-${term}`}
          role="tooltip"
          style={{
            position: "fixed",
            left: `${pos.left}px`,
            top: pos.above ? undefined : `${pos.top}px`,
            bottom: pos.above ? `${window.innerHeight - pos.top}px` : undefined,
            transform: "translateX(-50%)",
          }}
        >
          <strong className="glossary-tooltip-term">{term}</strong>
          <span className="glossary-tooltip-def">{definition}</span>
        </span>
      )}
    </span>
  );
}
