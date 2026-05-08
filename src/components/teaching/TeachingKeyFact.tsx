import "./teaching.css";

interface Props {
  fact: string;
  label?: string;
}

export function TeachingKeyFact({ fact, label = "Key Fact" }: Props) {
  return (
    <div className="teaching-key-fact">
      <span className="key-fact-label">{label}</span>
      <p className="key-fact-text">{fact}</p>
    </div>
  );
}
