import { useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface AccordionItem {
  title: string;
  content: string;
}

interface Props {
  items: AccordionItem[];
  /** If true, multiple panels can be open at once. */
  allowMultiple?: boolean;
}

/** Locked from FINALS_v2 — frameless rows + entry stagger + chevron nudge on hover. */
export function TeachingAccordion({ items, allowMultiple = false }: Props) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0])); // first panel open by default
  const p = usePlayOnMount("tc-accord");

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <div className={p.className} ref={p.ref}>
      {items.map((it, i) => {
        const isOpen = open.has(i);
        return (
          <details key={i} open={isOpen} onToggle={(e) => {
            const detailsOpen = (e.currentTarget as HTMLDetailsElement).open;
            if (detailsOpen !== isOpen) toggle(i);
          }}>
            <summary>
              {it.title}
              <span className="tc-accord-chev">›</span>
            </summary>
            <div className="tc-accord-content">{it.content}</div>
          </details>
        );
      })}
    </div>
  );
}
