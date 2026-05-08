import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface GlossaryEntry {
  term: string;
  definition: string;
}

interface Props {
  entries: GlossaryEntry[];
}

/** Locked from FINALS_v2 — bg-inset rows + entry stagger + accent rail on hover. */
export function TeachingGlossary({ entries }: Props) {
  const p = usePlayOnMount("tc-glosslist");
  return (
    <div className={p.className} ref={p.ref}>
      {entries.map((e, i) => (
        <div key={i} className="tc-gl">
          <b>{e.term}</b>
          <div className="tc-gl-def">{e.definition}</div>
        </div>
      ))}
    </div>
  );
}
