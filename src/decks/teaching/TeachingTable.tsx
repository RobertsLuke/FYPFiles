import "./teaching.css";

interface Props {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export function TeachingTable({ caption, headers, rows }: Props) {
  return (
    <div className="teaching-table">
      <table>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
