import "./placeholders.css";

interface ComingSoonProps {
  title: string;
  note?: string;
}

export function ComingSoon({ title, note }: ComingSoonProps) {
  return (
    <div className="kasm-coming-soon">
      <div className="t">{title}</div>
      {note && <div className="s">{note}</div>}
    </div>
  );
}
