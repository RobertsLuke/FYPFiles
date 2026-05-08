import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface ComparisonItem {
  /** Attribute name (rendered as the left-column pill). */
  label: string;
  /** Two values: [left side (a), right side (b)]. */
  values: string[];
}

interface Props {
  /** Two side labels: [a, b]. Rendered as headers above their respective columns. */
  headers: string[];
  items: ComparisonItem[];
}

/**
 * Locked from FINALS_v2 — flat 3-col grid with row containers using `display: contents`
 * so a single :hover lights up all 3 cells in a row. Attribute pill on the LEFT.
 */
export function TeachingComparison({ headers, items }: Props) {
  const [left = "A", right = "B"] = headers;
  const p = usePlayOnMount("tc-compare-wrap");
  return (
    <div className={p.className} ref={p.ref}>
      <div className="tc-compare">
        <div className="tc-cmp-row" role="presentation">
          <span className="tc-cmp-cell tc-cmp-spacer" aria-hidden />
          <span className="tc-cmp-cell tc-cmp-h-a">{left}</span>
          <span className="tc-cmp-cell tc-cmp-h-b">{right}</span>
        </div>
        {items.map((row, i) => (
          <div key={i} className="tc-cmp-row">
            <span className="tc-cmp-cell tc-cmp-attr">{row.label}</span>
            <span className="tc-cmp-cell tc-cmp-a">{row.values[0]}</span>
            <span className="tc-cmp-cell tc-cmp-b">{row.values[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
