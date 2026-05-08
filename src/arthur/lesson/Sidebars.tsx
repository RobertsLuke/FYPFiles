interface Props {
  leftOpen: boolean;
  rightOpen: boolean;
  onToggleLeft: () => void;
  onToggleRight: () => void;
}

/**
 * Collapsible left (Learn nav) + right (insights) sidebars. Absolutely
 * positioned within the lesson stage so the chat column never reflows.
 * Edge tabs are transparent until hover; chevron flips when open.
 */
export function Sidebars({ leftOpen, rightOpen, onToggleLeft, onToggleRight }: Props) {
  return (
    <>
      <aside className="lesson-side left">
        <div className="inner">
          <nav className="kw-learn-side">
            <div className="kw-learn-group-title">My work</div>
            <button className="kw-learn-active">Courses <span className="kw-learn-count">3</span></button>
            <button>Decks <span className="kw-learn-count">12</span></button>
            <button>Custom reviews <span className="kw-learn-count">2</span></button>
            <div className="kw-learn-group-title">Live</div>
            <button>Active sessions <span className="kw-learn-count">2</span></button>
            <button>Invitations <span className="kw-learn-count">1</span></button>
          </nav>
        </div>
      </aside>
      <aside className="lesson-side right">
        <div className="inner lesson-insights">
          <h5>This topic</h5>
          <div className="lesson-stat-grid">
            <div className="lesson-stat"><div className="v">68%</div><div className="l">Mastery</div><div className="sub">+12% this week</div></div>
            <div className="lesson-stat"><div className="v">4.2</div><div className="l">Avg rating</div><div className="sub">out of 5</div></div>
            <div className="lesson-stat"><div className="v">23m</div><div className="l">Today</div></div>
            <div className="lesson-stat"><div className="v">12d</div><div className="l">Streak</div></div>
          </div>
          <div className="lesson-ai-card">
            <b>Arthur's read:</b> keep going — your streak is at its highest this month.
          </div>
        </div>
      </aside>
      <button
        type="button"
        className="lesson-edge-tab left-tab"
        aria-label={leftOpen ? "Close lessons sidebar" : "Open lessons sidebar"}
        aria-expanded={leftOpen}
        onClick={onToggleLeft}
      >
        <span className="chev">›</span>
      </button>
      <button
        type="button"
        className="lesson-edge-tab right-tab"
        aria-label={rightOpen ? "Close insights sidebar" : "Open insights sidebar"}
        aria-expanded={rightOpen}
        onClick={onToggleRight}
      >
        <span className="chev">‹</span>
      </button>
    </>
  );
}
