import "./Placeholder.css";

interface Props {
  title: string;
  subtitle?: string;
  note?: string;
}

export function Placeholder({ title, subtitle, note }: Props) {
  return (
    <div className="kw-page">
      <header className="kw-page-head">
        <h1>{title}</h1>
        {subtitle && <p className="kw-page-subtitle">{subtitle}</p>}
      </header>
      {note && (
        <div className="kw-page-note">
          <strong>Up next.</strong> {note}
        </div>
      )}
    </div>
  );
}
