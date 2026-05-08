import { useState } from "react";
import "./teaching.css";

interface Props {
  label: string;
  content: string;
}

export function TeachingReveal({ label, content }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`teaching-reveal ${open ? "open" : ""}`}>
      <button className="reveal-trigger" onClick={() => setOpen((o) => !o)}>
        <span className="reveal-chevron">{open ? "\u25BC" : "\u25B6"}</span>
        <span>{label}</span>
      </button>
      {open && (
        <div className="reveal-body">
          <p>{content}</p>
        </div>
      )}
    </div>
  );
}
