import { useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface Props {
  label: string;
  content: string;
}

export function TeachingReveal({ label, content }: Props) {
  const [shown, setShown] = useState(false);
  const p = usePlayOnMount("tc-reveal-wrap");

  return (
    <div className={p.className} ref={p.ref}>
      {label && <div className="tc-reveal-q">{label}</div>}
      <div
        className={`tc-reveal ${shown ? "tc-reveal-shown" : ""}`}
        onClick={() => setShown((s) => !s)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setShown((s) => !s);
          }
        }}
      >
        <span className="tc-reveal-chev">{"\u25B8"}</span>
        <span className="tc-reveal-text">{content}</span>
      </div>
    </div>
  );
}
