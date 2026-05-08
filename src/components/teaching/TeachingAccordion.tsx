import { useState } from "react";
import "./teaching.css";

interface AccordionItem {
  title: string;
  content: string;
}

interface Props {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export function TeachingAccordion({ items, allowMultiple = false }: Props) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div className="teaching-accordion">
      {items.map((item, i) => {
        const isOpen = openIndices.has(i);
        return (
          <div key={i} className={`accordion-item ${isOpen ? "open" : ""}`}>
            <button className="accordion-trigger" onClick={() => toggle(i)}>
              <span>{item.title}</span>
              <span className="accordion-chevron">{isOpen ? "\u25B2" : "\u25BC"}</span>
            </button>
            {isOpen && (
              <div className="accordion-body">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
