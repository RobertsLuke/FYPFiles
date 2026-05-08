import "../card.css";

interface Props {
  title: string;
  onRate?: (rating: number) => void;
}

export function CoverCard({ title, onRate }: Props) {
  return (
    <div className="deck-card single-sided">
      <div className="card-inner">
        <div className="card-face card-face-front" style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "32px",
          gap: "24px",
        }}>
          <div style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--card-text-secondary)",
            fontWeight: 600,
          }}>
            Lesson Deck
          </div>
          <h2 style={{
            fontSize: "1.4rem",
            fontWeight: 700,
            color: "var(--card-text)",
            lineHeight: 1.3,
          }}>
            {title}
          </h2>
          <div style={{
            width: "40px",
            height: "3px",
            background: "var(--accent)",
            borderRadius: "2px",
          }} />
          <button
            onClick={() => onRate?.(5)}
            style={{
              marginTop: "8px",
              padding: "12px 40px",
              fontSize: "1rem",
              fontWeight: 600,
              border: "none",
              borderRadius: "12px",
              background: "var(--accent, #4ea3ff)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Begin
          </button>
        </div>
      </div>
    </div>
  );
}
