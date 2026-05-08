import { Icon } from "../../components/ui/Icon";
import "./Stats.css";

const ACTIVITY_SEED = [
  1,0,2,1,0,0,0, 2,1,0,1,1,0,0, 1,3,2,1,0,0,0, 3,2,2,1,3,1,0,
  0,1,3,4,2,0,0, 2,3,4,3,1,0,0, 1,2,3,2,2,1,0, 3,4,3,2,1,1,0,
  2,3,4,3,2,1,0, 3,4,4,3,2,0,0, 1,2,3,4,3,1,0, 2,3,4,4,3,2,1,
  1,2,3,3,4,2,1, 0,1,2,3,4,3,1, 2,3,4,4,3,2,1, 3,4,4,3,2,1,0,
  4,3,2,1,0,0,0,
];
const WEEKS = 17;
const DAYS = 7;

function monthLabels(): string[] {
  const names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const now = new Date();
  const out: string[] = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(now);
    d.setMonth(d.getMonth() - (3 - i));
    out.push(names[d.getMonth()]);
  }
  return out;
}

export function Stats() {
  const cells: number[] = [];
  for (let i = 0; i < WEEKS * DAYS; i++) cells.push(ACTIVITY_SEED[i % ACTIVITY_SEED.length]);
  const months = monthLabels();

  return (
    <div className="st">
      <div className="st-headline">
        You're on a <span className="accent">12 day streak</span>.
      </div>

      <div className="st-stats">
        <div className="st-stat">
          <div className="row">
            <Icon name="calendar" size={16} className="st-stat-ico" />
            <div className="v">68%</div>
          </div>
          <div className="l">Week</div>
        </div>
        <div className="st-stat">
          <div className="row">
            <Icon name="chart.bar.fill" size={16} className="st-stat-ico" />
            <div className="v">86%</div>
          </div>
          <div className="l">Accuracy</div>
        </div>
        <div className="st-stat">
          <div className="row">
            <Icon name="clock.fill" size={16} className="st-stat-ico" />
            <div className="v">3h 24m</div>
          </div>
          <div className="l">Time</div>
        </div>
      </div>

      {/* Activity map — GitHub-style */}
      <div className="st-map">
        <div className="head">
          <div className="t">Activity</div>
          <div className="r"><b>68</b> sessions · 4 months</div>
        </div>
        <div className="months">
          <span className="lead"></span>
          {months.map((m, i) => <span key={i}>{m}</span>)}
        </div>
        <div className="grid">
          <div className="wd">Mon</div>
          <div className="wd"></div>
          <div className="wd">Wed</div>
          <div className="wd"></div>
          <div className="wd">Fri</div>
          <div className="wd"></div>
          <div className="wd">Sun</div>
          {cells.map((l, i) => (
            <div key={i} className="cell" data-l={String(l)} />
          ))}
        </div>
        <div className="legend">
          Less
          <div className="leg-cell"></div>
          <div className="leg-cell" data-l="1"></div>
          <div className="leg-cell" data-l="2"></div>
          <div className="leg-cell" data-l="3"></div>
          <div className="leg-cell" data-l="4"></div>
          More
        </div>
      </div>

      <div className="st-sec">Strongest</div>
      <div className="st-row" data-col="bio">
        <div className="sdot"></div>
        <div className="info"><div className="name">Photosynthesis</div><div className="sub">Biology · 88% mastery</div></div>
        <Ring pct={88} />
      </div>
      <div className="st-row" data-col="phys">
        <div className="sdot"></div>
        <div className="info"><div className="name">Newton's laws</div><div className="sub">Physics · 72% mastery</div></div>
        <Ring pct={72} />
      </div>

      <div className="st-sec" style={{ marginTop: 14 }}>Needs work</div>
      <div className="st-row" data-col="cs">
        <div className="sdot"></div>
        <div className="info"><div className="name">Python loops</div><div className="sub">CS · 22% mastery</div></div>
        <Ring pct={22} />
      </div>
      <div className="st-row" data-col="chem">
        <div className="sdot"></div>
        <div className="info"><div className="name">Ionic bonding</div><div className="sub">Chemistry · 12% mastery</div></div>
        <Ring pct={12} />
      </div>
    </div>
  );
}

function Ring({ pct }: { pct: number }) {
  return (
    <div
      className="st-ring"
      data-pct={pct}
      style={{ "--pct": pct } as React.CSSProperties}
    />
  );
}
