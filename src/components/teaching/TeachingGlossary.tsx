import "./teaching.css";

interface GlossaryEntry {
  term: string;
  definition: string;
}

interface Props {
  entries: GlossaryEntry[];
}

export function TeachingGlossary({ entries }: Props) {
  return (
    <dl className="teaching-glossary">
      {entries.map((entry, i) => (
        <div key={i} className="glossary-entry">
          <dt>{entry.term}</dt>
          <dd>{entry.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
