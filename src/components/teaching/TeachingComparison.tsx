import "./teaching.css";

interface ComparisonItem {
  label: string;
  values: string[];
}

interface Props {
  title?: string;
  headers: string[];
  items: ComparisonItem[];
}

export function TeachingComparison({ title, headers, items }: Props) {
  return (
    <div className="teaching-comparison">
      {title && <h4 className="comparison-title">{title}</h4>}
      <table>
        <thead>
          <tr>
            <th />
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td className="row-label">{item.label}</td>
              {item.values.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
