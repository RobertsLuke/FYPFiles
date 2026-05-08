import { type CSSProperties } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

/* ============================================================
 * TeachingChart · 18 locked chart styles (SVG + HTML/CSS grid).
 * Ported verbatim from mocks/learn/lesson-comp-charts-v1.html —
 * markup, viewBox, SVG paths, animations — inside a single file.
 * Each variant is a sub-component selected through a switch.
 * ============================================================ */

export type ChartStyle =
  | "bar"
  | "line"
  | "donut"
  | "scatter"
  | "area"
  | "heatmap"
  | "stacked"
  | "hbar"
  | "grouped"
  | "radar"
  | "bullet"
  | "hist"
  | "sankey"
  | "gauge"
  | "rank"
  | "gantt"
  | "funnel"
  | "bubble";

export interface ChartSlice {
  label: string;
  pct: number;
  color?: string;
}
export interface ChartSeries {
  name: string;
  values: number[];
  color?: string;
}
export interface ChartScatterPt {
  x: number;
  y: number;
  r?: number;
  group?: string;
}
export interface ChartFlow {
  from: string;
  to: string;
  value: number;
  color?: "ok" | "accent" | "err";
}
export interface ChartTask {
  name: string;
  start: number;
  end: number;
  color?: "a" | "b" | "c" | "d";
}

interface Props {
  style: ChartStyle;
  title?: string;
  // bar / hbar / hist / rank · single series
  data?: { label: string; value: number }[];
  // line / area · single series
  points?: { x: string | number; y: number }[];
  // donut / funnel
  slices?: ChartSlice[];
  // scatter / bubble
  scatter?: ChartScatterPt[];
  // heatmap
  heat?: number[][];
  rowLabels?: string[];
  colLabels?: string[];
  // stacked / grouped
  series?: ChartSeries[];
  categories?: string[];
  // radar
  axes?: { label: string; value: number }[];
  // bullet
  target?: number;
  max?: number;
  bands?: { poor: number; ok: number; good: number };
  // sankey
  flows?: ChartFlow[];
  // gauge
  value?: number;
  unit?: string;
  description?: string;
  // rank
  ranks?: { name: string; value: number }[];
  // gantt
  tasks?: ChartTask[];
  weeks?: number;
  today?: number;
}

function Header({ title }: { title?: string }) {
  if (!title) return null;
  return <div className="tc-ch-title">{title}</div>;
}

// ============================================================
// 1 · BAR
// ============================================================
function BarChart({ title, data }: Props) {
  const bars = (data && data.length > 0 ? data : [
    { label: "Eye", value: 1000 },
    { label: "Light", value: 200 },
    { label: "Confocal", value: 150 },
    { label: "Super-res", value: 10 },
    { label: "SEM", value: 1 },
    { label: "TEM", value: 0.2 },
  ]).slice(0, 8);

  const top = Math.max(...bars.map((b) => b.value));
  const plotTop = 40;
  const plotBottom = 170;
  const plotH = plotBottom - plotTop;
  const innerWidth = 420 - 55;
  const barWidth = 40;
  const step = Math.max(barWidth + 8, innerWidth / bars.length);
  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");

  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-bar" viewBox="0 0 420 200">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="90" x2="410" y2="90" />
        <line className="tc-ch-grid" x1="40" y1="140" x2="410" y2="140" />
        <line className="tc-ch-axis" x1="40" y1="170" x2="410" y2="170" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(top)}</text>
        <text className="tc-ch-tick" x="35" y="94" textAnchor="end">{Math.round(top / 2)}</text>
        <text className="tc-ch-tick" x="35" y="144" textAnchor="end">{Math.round(top / 10)}</text>
        <text className="tc-ch-tick" x="35" y="174" textAnchor="end">0</text>
        {bars.map((b, i) => {
          const h = top > 0 ? Math.max(2, (b.value / top) * plotH) : 0;
          const x = 55 + i * step;
          const y = plotBottom - h;
          return (
            <g className="tc-ch-bar-group" key={`${b.label}-${i}`}>
              <rect className="tc-ch-bar-rect" x={x} y={y} width={barWidth} height={h} rx="5" />
              <text className="tc-ch-bar-val" x={x + barWidth / 2} y={y - 5}>{b.value}</text>
              <text className="tc-ch-lbl" x={x + barWidth / 2} y="188" textAnchor="middle">{b.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// 2 · LINE
// ============================================================
function LineChart({ title, points }: Props) {
  const pts = points && points.length > 0 ? points : [
    { x: "Mon", y: 12 },
    { x: "Tue", y: 28 },
    { x: "Wed", y: 34 },
    { x: "Thu", y: 30 },
    { x: "Fri", y: 42 },
    { x: "Sat", y: 46 },
    { x: "Sun", y: 44 },
  ];
  const maxY = Math.max(...pts.map((p) => p.y), 60);
  const plotTop = 40;
  const plotBottom = 170;
  const plotH = plotBottom - plotTop;
  const leftX = 55;
  const rightX = 395;
  const step = pts.length > 1 ? (rightX - leftX) / (pts.length - 1) : 0;
  const coords = pts.map((p, i) => ({
    x: leftX + i * step,
    y: plotBottom - (p.y / maxY) * plotH,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${plotBottom} L ${coords[0].x} ${plotBottom} Z`;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-line" viewBox="0 0 420 200">
        <defs>
          <linearGradient id="tc-ch-areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="95" x2="410" y2="95" />
        <line className="tc-ch-grid" x1="40" y1="150" x2="410" y2="150" />
        <line className="tc-ch-axis" x1="40" y1="170" x2="410" y2="170" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(maxY)}</text>
        <text className="tc-ch-tick" x="35" y="99" textAnchor="end">{Math.round(maxY / 2)}</text>
        <text className="tc-ch-tick" x="35" y="154" textAnchor="end">0</text>

        <path className="tc-ch-line-area" d={areaPath} />
        <path className="tc-ch-line-path" d={linePath} />
        {coords.map((c, i) => (
          <g className="tc-ch-pt-group" key={i}>
            <circle className="tc-ch-line-pt" cx={c.x} cy={c.y} />
            <text className="tc-ch-pt-val" x={c.x} y={c.y - 10}>{pts[i].y}</text>
          </g>
        ))}
        {pts.map((pt, i) => (
          <text className="tc-ch-lbl" key={`l-${i}`} x={coords[i].x} y="188" textAnchor="middle">
            {pt.x}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ============================================================
// 3 · DONUT
// ============================================================
function DonutChart({ title, slices }: Props) {
  const s = slices && slices.length > 0 ? slices : [
    { label: "5\u2605", pct: 30, color: "var(--r5)" },
    { label: "4\u2605", pct: 28, color: "var(--r4)" },
    { label: "3\u2605", pct: 20, color: "var(--r3)" },
    { label: "2\u2605", pct: 14, color: "var(--r2)" },
    { label: "1\u2605", pct: 8, color: "var(--r1)" },
  ];
  const palette = ["var(--r5)", "var(--r4)", "var(--r3)", "var(--r2)", "var(--r1)", "var(--accent)"];
  const radius = 48;
  const circumference = 2 * Math.PI * radius; // ~301.59
  const total = s.reduce((a, b) => a + b.pct, 0);
  // Walk the circle, adding slices. Rotation is -90° for the first slice (start at 12 o'clock).
  let running = 0;
  const withAngles = s.map((sl) => {
    const pct = sl.pct;
    const rotation = -90 + (running / 100) * 360;
    running += pct;
    const dashOn = (pct / 100) * circumference;
    const dashOff = circumference - dashOn;
    return { ...sl, rotation, dashOn, dashOff };
  });

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <div className="tc-ch-donut">
        <svg viewBox="0 0 120 120" className="tc-ch-chart tc-ch-donut-svg">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--bg-inset)" strokeWidth="24" />
          {withAngles.map((sl, i) => (
            <circle
              key={i}
              className="tc-ch-slice"
              cx="60"
              cy="60"
              r={radius}
              stroke={sl.color ?? palette[i % palette.length]}
              transform={`rotate(${sl.rotation} 60 60)`}
              strokeDasharray={`${sl.dashOn} ${sl.dashOff}`}
              style={{
                ["--tc-ch-dash" as string]: `${circumference}`,
              }}
            />
          ))}
          <text className="tc-ch-donut-center" x="60" y="62">{total}</text>
          <text className="tc-ch-donut-sub" x="60" y="76">total</text>
        </svg>
        <div className="tc-ch-legend">
          {s.map((sl, i) => (
            <span
              key={i}
              className="tc-ch-sw"
              style={{ ["--tc-ch-sw" as string]: sl.color ?? palette[i % palette.length] }}
            >
              {sl.label} &middot; {sl.pct}%
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 4 · SCATTER
// ============================================================
function ScatterChart({ title, scatter }: Props) {
  const pts = scatter && scatter.length > 0 ? scatter : [
    { x: 2, y: 2 }, { x: 5, y: 5 }, { x: 10, y: 4 }, { x: 15, y: 6 },
    { x: 20, y: 7 }, { x: 25, y: 8 }, { x: 30, y: 8.5 }, { x: 35, y: 9 },
    { x: 40, y: 9.5 }, { x: 45, y: 9.8 }, { x: 50, y: 10 }, { x: 55, y: 10 },
    { x: 22, y: 3, group: "warn" }, { x: 28, y: 4, group: "warn" },
  ];

  const xMax = Math.max(...pts.map((p) => p.x), 60);
  const yMax = Math.max(...pts.map((p) => p.y), 10);
  const xFor = (x: number) => 40 + (x / xMax) * 360;
  const yFor = (y: number) => 180 - (y / yMax) * 140;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-scatter" viewBox="0 0 420 220">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="100" x2="410" y2="100" />
        <line className="tc-ch-grid" x1="40" y1="160" x2="410" y2="160" />
        <line className="tc-ch-axis" x1="40" y1="180" x2="410" y2="180" />
        <line className="tc-ch-axis" x1="40" y1="40" x2="40" y2="180" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">+10%</text>
        <text className="tc-ch-tick" x="35" y="104" textAnchor="end">+5%</text>
        <text className="tc-ch-tick" x="35" y="164" textAnchor="end">0</text>
        {pts.map((pt, i) => (
          <circle
            key={i}
            className="tc-ch-scatter-pt"
            cx={xFor(pt.x)}
            cy={yFor(pt.y)}
            style={pt.group === "warn" ? { fill: "var(--warn)" } : undefined}
          />
        ))}
      </svg>
    </div>
  );
}

// ============================================================
// 5 · AREA
// ============================================================
function AreaChart({ title, points }: Props) {
  const pts = points && points.length > 0 ? points : [
    { x: "W1", y: 10 }, { x: "W2", y: 22 }, { x: "W3", y: 40 },
    { x: "W4", y: 60 }, { x: "W5", y: 85 }, { x: "W6", y: 100 },
    { x: "W7", y: 115 }, { x: "W8", y: 128 }, { x: "W9", y: 132 },
  ];
  const maxY = Math.max(...pts.map((p) => p.y), 1);
  const leftX = 50;
  const rightX = 400;
  const plotTop = 38;
  const plotBottom = 170;
  const step = pts.length > 1 ? (rightX - leftX) / (pts.length - 1) : 0;
  const coords = pts.map((p, i) => ({
    x: leftX + i * step,
    y: plotBottom - (p.y / maxY) * (plotBottom - plotTop),
  }));
  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${plotBottom} L ${coords[0].x} ${plotBottom} Z`;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-area" viewBox="0 0 420 200">
        <defs>
          <linearGradient id="tc-ch-areaGradStack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="90" x2="410" y2="90" />
        <line className="tc-ch-grid" x1="40" y1="140" x2="410" y2="140" />
        <line className="tc-ch-axis" x1="40" y1="170" x2="410" y2="170" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(maxY)}</text>
        <text className="tc-ch-tick" x="35" y="94" textAnchor="end">{Math.round(maxY / 2)}</text>
        <text className="tc-ch-tick" x="35" y="144" textAnchor="end">{Math.round(maxY / 8)}</text>
        <text className="tc-ch-tick" x="35" y="174" textAnchor="end">0</text>
        <path className="tc-ch-area-path" d={areaPath} />
        <path className="tc-ch-area-line" d={linePath} />
        {pts.map((pt, i) => (
          <text className="tc-ch-lbl" key={i} x={coords[i].x} y="188" textAnchor="middle">
            {pt.x}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ============================================================
// 6 · HEATMAP
// ============================================================
function HeatMap({ title, heat, rowLabels, colLabels }: Props) {
  const rows = rowLabels ?? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weeks = colLabels ?? Array.from({ length: 12 }, (_, i) => `W${i + 1}`);
  const grid: number[][] =
    heat && heat.length > 0
      ? heat
      : rows.map((_, i) =>
          weeks.map((__, w) => {
            const r = Math.round(((i + 1) * 7 + w * 3 + Math.sin(i + w) * 3) % 5);
            return Math.max(0, r);
          })
        );

  const scale = [
    "var(--bg-inset)",
    "color-mix(in srgb, var(--r2) 30%, var(--bg-inset))",
    "color-mix(in srgb, var(--r3) 50%, var(--bg-inset))",
    "color-mix(in srgb, var(--r4) 70%, var(--bg-inset))",
    "var(--r5)",
  ];
  let counter = 0;
  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  const colCount = weeks.length;
  const gridTemplate = `50px repeat(${colCount}, 1fr)`;

  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <div className="tc-ch-heat">
        {rows.map((label, r) => (
          <div
            key={label}
            className="tc-ch-heat-row"
            style={{ gridTemplateColumns: gridTemplate }}
          >
            <span className="tc-ch-heat-lbl">{label}</span>
            {grid[r]?.map((v, c) => {
              const idx = Math.min(4, Math.max(0, Math.round(v)));
              const delay = counter++ * 8;
              return (
                <div
                  key={c}
                  className="tc-ch-heat-cell"
                  style={{
                    background: scale[idx],
                    transitionDelay: `${delay}ms`,
                  }}
                />
              );
            })}
          </div>
        ))}
        <div className="tc-ch-heat-cols" style={{ gridTemplateColumns: gridTemplate }}>
          <span />
          {weeks.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 7 · STACKED BAR
// ============================================================
function StackedChart({ title, series, categories }: Props) {
  const cats = categories ?? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const srs: ChartSeries[] =
    series && series.length > 0
      ? series
      : [
          { name: "Decks", values: [40, 30, 50, 35, 60, 45], color: "var(--accent)" },
          { name: "Lessons", values: [30, 45, 35, 35, 35, 35], color: "var(--ok)" },
          { name: "Review", values: [20, 25, 25, 25, 20, 25], color: "var(--warn)" },
        ];
  // Compute a rough max for y-scale: sum of biggest column.
  const columnTotals = cats.map((_, i) => srs.reduce((acc, s) => acc + (s.values[i] ?? 0), 0));
  const maxTotal = Math.max(...columnTotals, 1);
  const barWidth = 40;
  const plotTop = 40;
  const plotBottom = 170;
  const plotH = plotBottom - plotTop;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-stacked" viewBox="0 0 420 200">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="90" x2="410" y2="90" />
        <line className="tc-ch-grid" x1="40" y1="140" x2="410" y2="140" />
        <line className="tc-ch-axis" x1="40" y1="170" x2="410" y2="170" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(maxTotal)}</text>
        <text className="tc-ch-tick" x="35" y="94" textAnchor="end">{Math.round((maxTotal * 2) / 3)}</text>
        <text className="tc-ch-tick" x="35" y="144" textAnchor="end">{Math.round(maxTotal / 3)}</text>
        <text className="tc-ch-tick" x="35" y="174" textAnchor="end">0</text>

        {cats.map((cat, ci) => {
          const x = 60 + ci * 55;
          let cursorY = plotBottom;
          return (
            <g key={cat}>
              {srs.map((s, si) => {
                const v = s.values[ci] ?? 0;
                const h = (v / maxTotal) * plotH;
                cursorY -= h;
                const y = cursorY;
                const rx = si === srs.length - 1 ? 3 : 0;
                return (
                  <rect
                    key={s.name}
                    className="tc-ch-seg"
                    x={x}
                    y={y}
                    width={barWidth}
                    height={h}
                    rx={rx}
                    fill={s.color ?? `var(--accent)`}
                  />
                );
              })}
              <text className="tc-ch-lbl" x={x + barWidth / 2} y="188" textAnchor="middle">{cat}</text>
            </g>
          );
        })}
      </svg>
      <div className="tc-ch-legend">
        {[...srs].reverse().map((s) => (
          <span
            key={s.name}
            className="tc-ch-sw"
            style={{ ["--tc-ch-sw" as string]: s.color ?? "var(--accent)" }}
          >
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 8 · HORIZONTAL BAR
// ============================================================
function HBarChart({ title, data }: Props) {
  const rows = (data && data.length > 0 ? data : [
    { label: "Microscopy", value: 85 },
    { label: "Cell biology", value: 72 },
    { label: "Biochemistry", value: 60 },
    { label: "Genetics", value: 45 },
    { label: "Anatomy", value: 28 },
  ]).slice(0, 8);
  const max = Math.max(...rows.map((r) => r.value), 100);
  const axisX = 120;
  const maxWidth = 260;
  const rowStep = Math.max(28, 160 / rows.length);

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-hbar" viewBox="0 0 420 180">
        <line className="tc-ch-axis" x1={axisX} y1="10" x2={axisX} y2={10 + rows.length * rowStep} />
        {rows.map((r, i) => {
          const y = 18 + i * rowStep;
          const width = (r.value / max) * maxWidth;
          return (
            <g key={r.label}>
              <text className="tc-ch-lbl" x={axisX - 6} y={y + 12} textAnchor="end">
                {r.label}
              </text>
              <rect className="tc-ch-hbar-rect" x={axisX + 2} y={y} width={width} height="18" rx="4" />
              <text className="tc-ch-tick" x={axisX + 2 + width + 6} y={y + 14}>
                {r.value}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// 9 · GROUPED BAR
// ============================================================
function GroupedChart({ title, series, categories }: Props) {
  const cats = categories ?? ["Biology", "CS", "Maths"];
  const srs: ChartSeries[] =
    series && series.length > 0
      ? series
      : [
          { name: "This week", values: [90, 75, 55], color: "var(--accent)" },
          { name: "Last week", values: [70, 95, 80], color: "var(--ok)" },
          { name: "2 weeks ago", values: [50, 60, 65], color: "var(--warn)" },
        ];
  const max = Math.max(...srs.flatMap((s) => s.values), 1);
  const plotTop = 40;
  const plotBottom = 150;
  const plotH = plotBottom - plotTop;
  const subBarWidth = 20;
  const groupPad = 45;
  const groupWidth = srs.length * subBarWidth + groupPad;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-grouped" viewBox="0 0 420 200">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="95" x2="410" y2="95" />
        <line className="tc-ch-axis" x1="40" y1="150" x2="410" y2="150" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(max)}</text>
        <text className="tc-ch-tick" x="35" y="99" textAnchor="end">{Math.round(max / 2)}</text>
        <text className="tc-ch-tick" x="35" y="154" textAnchor="end">0</text>
        {cats.map((cat, ci) => {
          const groupX = 55 + ci * groupWidth;
          return (
            <g key={cat}>
              {srs.map((s, si) => {
                const v = s.values[ci] ?? 0;
                const h = (v / max) * plotH;
                const x = groupX + si * subBarWidth;
                const y = plotBottom - h;
                const gClass = ["tc-ch-g1", "tc-ch-g2", "tc-ch-g3"][si] ?? "tc-ch-g1";
                return (
                  <rect
                    key={s.name}
                    className={gClass}
                    x={x}
                    y={y}
                    width={subBarWidth}
                    height={h}
                    rx="3"
                    fill={s.color ?? "var(--accent)"}
                  />
                );
              })}
              <text className="tc-ch-lbl" x={groupX + (srs.length * subBarWidth) / 2} y="168" textAnchor="middle">
                {cat}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="tc-ch-legend">
        {srs.map((s) => (
          <span
            key={s.name}
            className="tc-ch-sw"
            style={{ ["--tc-ch-sw" as string]: s.color ?? "var(--accent)" }}
          >
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 10 · RADAR
// ============================================================
function RadarChart({ title, axes }: Props) {
  const ax = axes && axes.length > 0 ? axes : [
    { label: "Recall", value: 0.8 },
    { label: "Speed", value: 0.65 },
    { label: "Reasoning", value: 0.9 },
    { label: "Accuracy", value: 0.5 },
    { label: "Depth", value: 0.75 },
  ];
  const R = 90;
  const n = ax.length;
  const angle = (i: number) => (-Math.PI / 2) + (i * 2 * Math.PI) / n;
  const pt = (i: number, r: number) => ({
    x: Math.cos(angle(i)) * r,
    y: Math.sin(angle(i)) * r,
  });
  const ring = (rr: number) =>
    ax.map((_, i) => {
      const { x, y } = pt(i, rr);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  const poly = ax
    .map((a, i) => {
      const { x, y } = pt(i, R * a.value);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-radar" viewBox="0 0 240 220">
        <g transform="translate(120 110)">
          <polygon className="tc-ch-r-ring" points={ring(R)} />
          <polygon className="tc-ch-r-ring" points={ring(R * (2 / 3))} />
          <polygon className="tc-ch-r-ring" points={ring(R / 3)} />
          {ax.map((_, i) => {
            const { x, y } = pt(i, R);
            return <line key={i} className="tc-ch-r-axis" x1="0" y1="0" x2={x.toFixed(1)} y2={y.toFixed(1)} />;
          })}
          <polygon className="tc-ch-r-area" points={poly} />
          {ax.map((a, i) => {
            const { x, y } = pt(i, R * a.value);
            return <circle key={i} className="tc-ch-r-pt" cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.5" />;
          })}
          {ax.map((a, i) => {
            const { x, y } = pt(i, R * 1.15);
            return (
              <text key={a.label} className="tc-ch-r-lbl" x={x.toFixed(1)} y={y.toFixed(1)}>
                {a.label}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

// ============================================================
// 11 · BULLET
// ============================================================
function BulletChart({ title, value, target, max, bands }: Props) {
  const vMax = max ?? 60;
  const vTarget = target ?? 45;
  const vVal = value ?? Math.round(vMax * 0.66);
  const b = bands ?? { poor: 15, ok: 30, good: vMax };
  const scale = (n: number) => 40 + (n / vMax) * 340;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-bullet" viewBox="0 0 420 80">
        <rect className="tc-ch-band tc-ch-band-poor" x="40" y="20" width={scale(b.poor) - 40} height="28" rx="4" />
        <rect className="tc-ch-band tc-ch-band-ok" x={scale(b.poor)} y="20" width={scale(b.ok) - scale(b.poor)} height="28" />
        <rect className="tc-ch-band tc-ch-band-good" x={scale(b.ok)} y="20" width={scale(b.good) - scale(b.ok)} height="28" />
        <rect className="tc-ch-bullet-val" x="40" y="28" width={scale(vVal) - 40} height="12" rx="3" />
        <line className="tc-ch-bullet-target" x1={scale(vTarget)} y1="14" x2={scale(vTarget)} y2="54" />
        <text className="tc-ch-tick" x="40" y="65">0</text>
        <text className="tc-ch-tick" x={scale(b.poor)} y="65">{b.poor}</text>
        <text className="tc-ch-tick" x={scale(b.ok)} y="65">{b.ok}</text>
        <text className="tc-ch-tick" x={scale(vMax) - 20} y="65">{vMax}</text>
        <text className="tc-ch-lbl" x={scale(vTarget)} y="10" textAnchor="middle" style={{ fill: "var(--accent)" }}>
          target {vTarget}
        </text>
      </svg>
    </div>
  );
}

// ============================================================
// 12 · HISTOGRAM
// ============================================================
function HistChart({ title, data }: Props) {
  const bins = (data && data.length > 0 ? data : [
    { label: "0s", value: 20 }, { label: "", value: 40 }, { label: "", value: 75 },
    { label: "", value: 105 }, { label: "20s", value: 125 }, { label: "", value: 120 },
    { label: "", value: 95 }, { label: "", value: 70 }, { label: "", value: 50 },
    { label: "40s", value: 30 }, { label: "", value: 15 }, { label: "60+", value: 7 },
  ]).slice(0, 14);
  const max = Math.max(...bins.map((b) => b.value), 1);
  const plotTop = 40;
  const plotBottom = 170;
  const plotH = plotBottom - plotTop;
  const barWidth = 30;
  const leftX = 50;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-hist" viewBox="0 0 420 200">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="90" x2="410" y2="90" />
        <line className="tc-ch-grid" x1="40" y1="140" x2="410" y2="140" />
        <line className="tc-ch-axis" x1="40" y1="170" x2="410" y2="170" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">{Math.round(max)}</text>
        <text className="tc-ch-tick" x="35" y="94" textAnchor="end">{Math.round(max / 2)}</text>
        <text className="tc-ch-tick" x="35" y="144" textAnchor="end">{Math.round(max / 5)}</text>
        {bins.map((b, i) => {
          const h = (b.value / max) * plotH;
          const x = leftX + i * barWidth;
          return (
            <rect key={i} className="tc-ch-hb" x={x} y={plotBottom - h} width={barWidth} height={h} />
          );
        })}
        {bins.map((b, i) => {
          if (!b.label) return null;
          const x = leftX + i * barWidth + barWidth / 2;
          return (
            <text key={`l-${i}`} className="tc-ch-lbl" x={x} y="188" textAnchor="middle">
              {b.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// 13 · SANKEY
// ============================================================
function SankeyChart({ title, flows }: Props) {
  const f: ChartFlow[] =
    flows && flows.length > 0
      ? flows
      : [
          { from: "Module 2", to: "Module 3", value: 40, color: "ok" },
          { from: "Module 2", to: "Review", value: 48, color: "accent" },
          { from: "Module 2", to: "Dropped", value: 12, color: "err" },
        ];
  const total = f.reduce((a, b) => a + b.value, 0) || 1;
  const leftTop = 30;
  const leftHeight = 140;
  const rightTop = 30;
  const gap = 3;
  const rightHeight = leftHeight - (f.length - 1) * gap;
  const leftX = 42;
  const rightX = 378;

  // Pre-compute proportional right-side bands (height + centre-y)
  let leftCursor = leftTop;
  let rightCursor = rightTop;
  const bands = f.map((flow) => {
    const h = Math.max(6, (flow.value / total) * rightHeight);
    const hLeft = (flow.value / total) * leftHeight;
    const leftCentre = leftCursor + hLeft / 2;
    const rightCentre = rightCursor + h / 2;
    leftCursor += hLeft;
    rightCursor += h + gap;
    return { flow, height: h, leftCentre, rightCentre, yTop: rightCursor - h - gap };
  });

  const colorClass = (c?: "ok" | "accent" | "err") => (c === "ok" ? "tc-ch-flow-a" : c === "err" ? "tc-ch-flow-c" : "tc-ch-flow-b");
  const nodeColorClass = (c?: "ok" | "accent" | "err") =>
    c === "ok" ? "tc-ch-node-ok" : c === "err" ? "tc-ch-node-err" : "tc-ch-node-accent";
  const labelColor = (c?: "ok" | "accent" | "err") =>
    c === "ok" ? "var(--ok)" : c === "err" ? "var(--err)" : "var(--fg-secondary)";

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-sankey" viewBox="0 0 420 200">
        <rect className="tc-ch-node" x="30" y={leftTop} width="12" height={leftHeight} rx="2" />
        {bands.map((b, i) => (
          <rect
            key={`n-${i}`}
            className={`tc-ch-node ${nodeColorClass(b.flow.color)}`}
            x={rightX}
            y={b.yTop}
            width="12"
            height={b.height}
            rx="2"
          />
        ))}
        {bands.map((b, i) => (
          <path
            key={`f-${i}`}
            className={`tc-ch-flow ${colorClass(b.flow.color)}`}
            strokeWidth={b.height}
            d={`M ${leftX} ${b.leftCentre} C 180 ${b.leftCentre}, 240 ${b.rightCentre}, ${rightX} ${b.rightCentre}`}
          />
        ))}
        <text className="tc-ch-s-lbl" x="20" y={leftTop + leftHeight / 2} textAnchor="end">
          {f[0]?.from ?? ""}
        </text>
        {bands.map((b, i) => {
          const pct = Math.round((b.flow.value / total) * 100);
          return (
            <text
              key={`l-${i}`}
              className="tc-ch-s-lbl"
              x={rightX + 22}
              y={b.rightCentre + 3}
              style={{ fill: labelColor(b.flow.color) }}
            >
              {b.flow.to} &middot; {pct}%
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// 14 · GAUGE
// ============================================================
function GaugeChart({ title, value, unit, description }: Props) {
  const v = typeof value === "number" ? Math.max(0, Math.min(100, value)) : 62;
  // Arc total ~ 339.29 (length of the 3/4 circle path). Offset = (1-v/100) * total.
  const total = 339.29;
  const offset = total - (v / 100) * total;
  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <div className="tc-ch-gauge">
        <svg viewBox="0 0 160 140" className="tc-ch-chart tc-ch-gauge-svg">
          <path className="tc-ch-g-track" d="M 20 110 A 60 60 0 1 1 140 110" />
          <path
            className="tc-ch-g-fill"
            d="M 20 110 A 60 60 0 1 1 140 110"
            style={{
              ["--tc-ch-g-total" as string]: `${total}`,
              ["--tc-ch-g-offset" as string]: `${offset}`,
            } as CSSProperties}
          />
          <text className="tc-ch-g-val" x="80" y="85">{v}%</text>
          <text className="tc-ch-g-unit" x="80" y="105">{unit ?? "mastered"}</text>
        </svg>
        {description && <div className="tc-ch-g-desc">{description}</div>}
      </div>
    </div>
  );
}

// ============================================================
// 15 · RANK
// ============================================================
function RankChart({ title, ranks }: Props) {
  const rows = ranks && ranks.length > 0 ? ranks : [
    { name: "Priya S.", value: 462 },
    { name: "Jon R.", value: 428 },
    { name: "Sara K.", value: 381 },
    { name: "You", value: 342 },
    { name: "Marc D.", value: 305 },
  ];
  const max = Math.max(...rows.map((r) => r.value), 1);
  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <div className="tc-ch-rank">
        {rows.map((r, i) => {
          const podium = i < 3 ? `tc-ch-rank-podium-${i + 1}` : "";
          return (
            <div key={`${r.name}-${i}`} className={`tc-ch-rank-row ${podium}`}>
              <span className="tc-ch-rank-n">{i + 1}</span>
              <span className="tc-ch-rank-name">{r.name}</span>
              <span className="tc-ch-rank-bar">
                <span style={{ width: `${Math.max(4, (r.value / max) * 100)}%` }} />
              </span>
              <span className="tc-ch-rank-val">{r.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// 16 · GANTT
// ============================================================
function GanttChart({ title, tasks, weeks, today }: Props) {
  const ts: ChartTask[] =
    tasks && tasks.length > 0
      ? tasks
      : [
          { name: "Module 1", start: 0, end: 1.25, color: "a" },
          { name: "Module 2", start: 0.8, end: 2.4, color: "b" },
          { name: "Project", start: 1.2, end: 3.4, color: "c" },
          { name: "Module 3", start: 2.2, end: 3.9, color: "d" },
        ];
  const wks = weeks ?? 5;
  const axisX = 100;
  const rightX = 410;
  const plotW = rightX - axisX;
  const xFor = (wk: number) => axisX + 5 + (wk / wks) * plotW;
  const todayWk = typeof today === "number" ? today : 2.1;
  const rowTop = 26;
  const rowStep = 30;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-gantt" viewBox="0 0 420 200">
        <line className="tc-ch-axis" x1={axisX} y1="15" x2={axisX} y2="170" />
        <line className="tc-ch-axis" x1={axisX} y1="170" x2="410" y2="170" />
        <line className="tc-ch-gantt-today" x1={xFor(todayWk)} y1="10" x2={xFor(todayWk)} y2="170" />
        <text className="tc-ch-lbl" x={xFor(todayWk)} y="8" textAnchor="middle" style={{ fill: "var(--err)" }}>
          TODAY
        </text>
        {ts.map((t, i) => {
          const x1 = xFor(t.start);
          const x2 = xFor(t.end);
          const cls = `tc-ch-gantt-task tc-ch-gantt-${t.color ?? "b"}`;
          const y = rowTop + i * rowStep;
          return (
            <g key={`${t.name}-${i}`}>
              <text className="tc-ch-lbl" x="95" y={y + 10} textAnchor="end">{t.name}</text>
              <rect className={cls} x={x1} y={y} width={Math.max(4, x2 - x1)} height="16" rx="3" />
            </g>
          );
        })}
        {Array.from({ length: wks }, (_, i) => (
          <text key={i} className="tc-ch-lbl" x={xFor(i + 0.5)} y="188" textAnchor="middle">
            W{i + 1}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ============================================================
// 17 · FUNNEL
// ============================================================
function FunnelChart({ title, slices }: Props) {
  const rows = slices && slices.length > 0 ? slices : [
    { label: "Viewed the module", pct: 100, color: "var(--r5)" },
    { label: "Started chunk 1", pct: 84, color: "var(--r4)" },
    { label: "Reached chunk 3", pct: 62, color: "var(--r3)" },
    { label: "Hit proficiency check", pct: 42, color: "var(--r2)" },
    { label: "Completed module", pct: 28, color: "var(--r1)" },
  ];
  const scale = ["var(--r5)", "var(--r4)", "var(--r3)", "var(--r2)", "var(--r1)"];
  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <div className="tc-ch-funnel">
        {rows.map((r, i) => (
          <div
            key={`${r.label}-${i}`}
            className="tc-ch-funnel-row"
            style={{
              background: r.color ?? scale[i % scale.length],
              width: `${Math.max(10, r.pct)}%`,
            }}
          >
            <span className="tc-ch-funnel-lbl">{r.label}</span>
            <span className="tc-ch-funnel-v">{r.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 18 · BUBBLE
// ============================================================
function BubbleChart({ title, scatter }: Props) {
  const bubbles = scatter && scatter.length > 0 ? scatter : [
    { x: 10, y: 80, r: 18 },
    { x: 20, y: 88, r: 24, group: "b" },
    { x: 32, y: 70, r: 32 },
    { x: 44, y: 50, r: 20, group: "c" },
    { x: 55, y: 32, r: 14, group: "d" },
    { x: 66, y: 70, r: 28, group: "b" },
    { x: 78, y: 25, r: 10, group: "c" },
  ];
  const xMax = Math.max(...bubbles.map((b) => b.x), 100);
  const yMax = Math.max(...bubbles.map((b) => b.y), 100);
  const xFor = (x: number) => 40 + (x / xMax) * 360;
  const yFor = (y: number) => 180 - (y / yMax) * 140;

  const p = usePlayOnMount("tc-ch-variant", "tc-ch-playing");
  return (
    <div className={p.className} ref={p.ref}>
      <Header title={title} />
      <svg className="tc-ch-chart tc-ch-bubble" viewBox="0 0 420 220">
        <line className="tc-ch-grid" x1="40" y1="40" x2="410" y2="40" />
        <line className="tc-ch-grid" x1="40" y1="100" x2="410" y2="100" />
        <line className="tc-ch-grid" x1="40" y1="160" x2="410" y2="160" />
        <line className="tc-ch-axis" x1="40" y1="180" x2="410" y2="180" />
        <line className="tc-ch-axis" x1="40" y1="40" x2="40" y2="180" />
        <text className="tc-ch-tick" x="35" y="44" textAnchor="end">100%</text>
        <text className="tc-ch-tick" x="35" y="104" textAnchor="end">60%</text>
        <text className="tc-ch-tick" x="35" y="164" textAnchor="end">20%</text>
        {bubbles.map((b, i) => {
          const cls = `tc-ch-bub${b.group ? ` tc-ch-bub-${b.group}` : ""}`;
          return <circle key={i} className={cls} cx={xFor(b.x)} cy={yFor(b.y)} r={b.r ?? 16} />;
        })}
      </svg>
    </div>
  );
}

// ============================================================
// Dispatch switch
// ============================================================
export function TeachingChart(props: Props) {
  switch (props.style) {
    case "bar":
      return <BarChart {...props} />;
    case "line":
      return <LineChart {...props} />;
    case "donut":
      return <DonutChart {...props} />;
    case "scatter":
      return <ScatterChart {...props} />;
    case "area":
      return <AreaChart {...props} />;
    case "heatmap":
      return <HeatMap {...props} />;
    case "stacked":
      return <StackedChart {...props} />;
    case "hbar":
      return <HBarChart {...props} />;
    case "grouped":
      return <GroupedChart {...props} />;
    case "radar":
      return <RadarChart {...props} />;
    case "bullet":
      return <BulletChart {...props} />;
    case "hist":
      return <HistChart {...props} />;
    case "sankey":
      return <SankeyChart {...props} />;
    case "gauge":
      return <GaugeChart {...props} />;
    case "rank":
      return <RankChart {...props} />;
    case "gantt":
      return <GanttChart {...props} />;
    case "funnel":
      return <FunnelChart {...props} />;
    case "bubble":
      return <BubbleChart {...props} />;
    default:
      return null;
  }
}
