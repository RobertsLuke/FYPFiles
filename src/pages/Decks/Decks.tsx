import { useState, useMemo, useEffect, useRef } from "react";
import { Icon } from "../../components/ui/Icon";
import "./Decks.css";

export interface DecksProps {
  onOpenDeck: (lessonPath: string) => void;
}

type SubjectColor = "bio" | "cs" | "phys" | "maths" | "chem";

interface DeckCard {
  id: string;
  title: string;
  subject: string;
  cardCount: number;
  progressPct: number;
  color: SubjectColor;
  icon: string;
  code: string;
  lessonPath: string;
  institution: string;
}

interface RecentChip {
  id: string;
  title: string;
  ago: string;
  pct: number;
  color: SubjectColor;
  icon: string;
  lessonPath: string;
}

const DECKS: DeckCard[] = [
  {
    id: "bio-microscopy",
    title: "Microscopy techniques",
    subject: "GCSE Biology",
    cardCount: 10,
    progressPct: 42,
    color: "bio",
    icon: "🔬",
    code: "BIO-D1",
    lessonPath: "/data/microscopy.yaml",
    institution: "KASM",
  },
  {
    id: "cs-python-basics",
    title: "Python basics",
    subject: "Intro to Python",
    cardCount: 10,
    progressPct: 30,
    color: "cs",
    icon: "🐍",
    code: "PY-D1",
    lessonPath: "/data/python-basics.yaml",
    institution: "Self-study",
  },
  {
    id: "cs-python-fl",
    title: "Functions &amp; loops",
    subject: "Intro to Python",
    cardCount: 14,
    progressPct: 18,
    color: "cs",
    icon: "🐍",
    code: "PY-D2",
    lessonPath: "/data/python-functions-loops.yaml",
    institution: "Self-study",
  },
];

const RECENT: RecentChip[] = [
  { id: "r1", title: "Microscopy", ago: "8 min ago", pct: 42, color: "bio",  icon: "🔬", lessonPath: "/data/microscopy.yaml" },
  { id: "r2", title: "Python basics", ago: "Yesterday", pct: 30, color: "cs", icon: "🐍", lessonPath: "/data/python-basics.yaml" },
  { id: "r3", title: "Functions &amp; loops", ago: "2 days ago", pct: 18, color: "cs", icon: "🐍", lessonPath: "/data/python-functions-loops.yaml" },
];

export function Decks({ onOpenDeck }: DecksProps) {
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const byInstitution = useMemo(() => {
    const map = new Map<string, DeckCard[]>();
    for (const d of DECKS) {
      if (!map.has(d.institution)) map.set(d.institution, []);
      map.get(d.institution)!.push(d);
    }
    return [...map.entries()];
  }, []);

  const searching = query.trim().length > 0;
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return DECKS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.subject.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="dk">
      {/* Search row */}
      <div className="dk-search-row">
        <div className="dk-search">
          <Icon name="magnifyingglass" size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search decks, topics, codes…"
          />
        </div>
        <button
          className={`dk-filter-btn${filterOpen ? " has-filter" : ""}`}
          onClick={() => setFilterOpen((o) => !o)}
          aria-label="Filter"
        >
          <Icon name="line.3.horizontal.decrease.circle" size={16} />
        </button>
      </div>

      {filterOpen && <FilterPanel />}

      {searching ? (
        <SearchResults results={searchResults} onOpen={(d) => onOpenDeck(d.lessonPath)} />
      ) : (
        <>
          {/* Recent rail */}
          {RECENT.length > 0 && (
            <>
              <div className="dk-rail-label">
                <div className="t">Recent · Jump back in</div>
                <div className="l">See all</div>
              </div>
              <RecentRail items={RECENT} onOpen={onOpenDeck} />
            </>
          )}

          {/* My decks */}
          <div className="dk-sec-head">
            <div className="t">My decks</div>
            <div className="link">Find more</div>
          </div>
          {DECKS.length === 0 ? (
            <div className="dk-empty">
              <div className="ttl">No decks yet</div>
              <div className="sub">Enrol on a course or add a lesson to start building your deck library.</div>
              <button className="dk-cta">🔎 Find decks</button>
            </div>
          ) : (
            byInstitution.map(([inst, decks]) => (
              <div key={inst} className="dk-inst-group">
                <div className="dk-inst-head">
                  <Icon name="building.2" size={14} />
                  {inst}
                </div>
                {decks.map((d) => (
                  <DeckCardView key={d.id} deck={d} onOpen={() => onOpenDeck(d.lessonPath)} />
                ))}
              </div>
            ))
          )}

          {/* Custom decks */}
          <div className="dk-sec-head" style={{ marginTop: 18 }}>
            <div className="t">Custom decks</div>
            <div className="link">Create</div>
          </div>
          <div className="dk-empty">
            <div className="ttl">No custom decks yet</div>
            <div className="sub">Play a few decks and we'll generate a focused review from your weakest cards.</div>
            <button className="dk-cta">+ Create your first</button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Components ──────────────────────────────────────────────────────────────

function FilterPanel() {
  return (
    <div className="dk-filter-panel">
      <div>
        <div className="fg-title">Subject</div>
        <div className="fg">
          <Chip active>All</Chip>
          <Chip>Biology</Chip>
          <Chip>CS</Chip>
          <Chip>Maths</Chip>
        </div>
      </div>
      <div>
        <div className="fg-title">Status</div>
        <div className="fg">
          <Chip active>Any</Chip>
          <Chip>Not started</Chip>
          <Chip>In progress</Chip>
          <Chip>Complete</Chip>
        </div>
      </div>
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return <button className={`dk-chip${active ? " active" : ""}`}>{children}</button>;
}

function RecentRail({ items, onOpen }: { items: RecentChip[]; onOpen: (path: string) => void }) {
  const railRef = useRef<HTMLDivElement>(null);
  const autoRef = useRef<number | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    // Duplicate children for seamless loop
    const originals = [...rail.children];
    originals.forEach((c) => rail.appendChild(c.cloneNode(true) as Node));

    const chip = rail.querySelector<HTMLDivElement>(".dk-chip-card");
    const step = () => (chip ? chip.getBoundingClientRect().width + 8 : 126);
    const halfWidth = () => rail.scrollWidth / 2;

    const tick = () => {
      rail.scrollTo({ left: rail.scrollLeft + step(), behavior: "smooth" });
      window.setTimeout(() => {
        if (rail.scrollLeft >= halfWidth()) rail.scrollLeft = rail.scrollLeft - halfWidth();
      }, 400);
    };

    const start = () => { if (!autoRef.current) autoRef.current = window.setInterval(tick, 3000); };
    const pause = () => { if (autoRef.current) { window.clearInterval(autoRef.current); autoRef.current = null; } };

    // Drag scroll
    let isDown = false, startX = 0, startScroll = 0;
    const onDown = (e: PointerEvent) => {
      isDown = true; startX = e.clientX; startScroll = rail.scrollLeft;
      rail.classList.add("dragging");
      rail.setPointerCapture(e.pointerId);
      pause();
    };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      rail.scrollLeft = startScroll - (e.clientX - startX);
    };
    const endDrag = (e: PointerEvent) => {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove("dragging");
      try { rail.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
      window.setTimeout(start, 1500);
    };

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    rail.addEventListener("pointerup", endDrag);
    rail.addEventListener("pointercancel", endDrag);
    rail.addEventListener("pointerleave", endDrag);
    rail.addEventListener("mouseenter", pause);
    rail.addEventListener("mouseleave", start);
    start();
    return () => {
      pause();
      rail.removeEventListener("pointerdown", onDown);
      rail.removeEventListener("pointermove", onMove);
      rail.removeEventListener("pointerup", endDrag);
      rail.removeEventListener("pointercancel", endDrag);
      rail.removeEventListener("pointerleave", endDrag);
    };
  }, []);

  return (
    <div className="dk-rail" ref={railRef}>
      {items.map((r) => (
        <div key={r.id} className="dk-chip-card" data-col={r.color} onClick={() => onOpen(r.lessonPath)}>
          <div className="cover-ico">{r.icon}</div>
          <div>
            <div className="ttl" dangerouslySetInnerHTML={{ __html: r.title }} />
            <div className="meta">{r.ago} · {r.pct}%</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function DeckCardView({ deck, onOpen }: { deck: DeckCard; onOpen: () => void }) {
  return (
    <div className="dk-course-card" data-col={deck.color} onClick={onOpen}>
      <div className="cover">{deck.icon}</div>
      <div className="body">
        <div className="ttl" dangerouslySetInnerHTML={{ __html: deck.title }} />
        <div className="meta">
          {deck.subject} · {deck.cardCount} cards
          <span className="code">{deck.code}</span>
        </div>
        <div className="prog">
          <div className="prog-fill" style={{ width: `${deck.progressPct}%` }} />
        </div>
      </div>
    </div>
  );
}

function SearchResults({ results, onOpen }: { results: DeckCard[]; onOpen: (d: DeckCard) => void }) {
  if (results.length === 0) {
    return <div className="dk-empty" style={{ marginTop: 12 }}><div className="ttl">No matches</div><div className="sub">Try a different topic or code.</div></div>;
  }
  return (
    <>
      <div className="dk-sec-head"><div className="t">Results</div></div>
      {results.map((d) => (
        <DeckCardView key={d.id} deck={d} onOpen={() => onOpen(d)} />
      ))}
    </>
  );
}
