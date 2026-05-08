import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface Props {
  caption?: string;
  headers: string[];
  rows: string[][];
}

/** Locked from FINALS_v2 — content-sized, accent left-rail on hover, row entry stagger. */
export function TeachingTable({ caption, headers, rows }: Props) {
  const p = usePlayOnMount("tc-tbl-wrap");
  return (
    <div className={p.className} ref={p.ref}>
      <table className="tc-tbl">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
