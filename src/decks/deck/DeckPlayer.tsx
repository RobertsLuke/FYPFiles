import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { generateDeckFromVariants, type DeckCard } from "../deck-generator";
import { DeckCardRenderer } from "./DeckCardRenderer";
import { useLiveSession, type LiveSessionConfig } from "../hooks/useLiveSession";
import { getLesson } from "@dataconnect/generated";
import { extractDeckVariants } from "../../lib/lesson-mapper";
import "../deck-player.css";
import "../deck-theme-v2.css";
import "../deck-variants-v2.css";

interface CardPhysics {
  rotation: number;
  offsetX: number;
}

interface DeckPlayerProps {
  lessonPath?: string;
  lessonId?: string;
  liveSession?: LiveSessionConfig;
}

export function DeckPlayer({ lessonPath, lessonId, liveSession }: DeckPlayerProps = {}) {
  const [deck, setDeck] = useState<{ title: string; cards: DeckCard[] } | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ratings, setRatings] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(true);
  const [introPhase, setIntroPhase] = useState<"waiting" | "playing" | "done">("waiting");
  const [dismissingIndex, setDismissingIndex] = useState<number | null>(null);
  const [deckKey, setDeckKey] = useState(0);

  // Live session
  const live = useLiveSession(liveSession);

  // Stack tuning (fixed — tweak panel removed).
  // Aligned with the mock defaults the user signed off in app-decks-classic-v1.
  const maxRotation = 6.0;
  const stackSpread = 8;
  const xDrift = 7;
  const maxVisible = 6;

  // Track which cards have been in the visible window so new ones don't animate in
  const seenCards = useRef<Set<string>>(new Set());

  const cardPhysics = useMemo<CardPhysics[]>(() => {
    if (!deck) return [];
    return deck.cards.map(() => ({
      rotation: (Math.random() * maxRotation * 2 - maxRotation),
      offsetX: (Math.random() * xDrift * 2 - xDrift),
    }));
  }, [deck, deckKey, maxRotation, xDrift]);

  const loadDeck = useCallback(async () => {
    setLoading(true);
    setCurrentIndex(0);
    setRatings(new Map());
    setIntroPhase("waiting");
    setDismissingIndex(null);
    seenCards.current = new Set();
    const shouldShuffle = !liveSession;

    // Try loading from Postgres first (via lessonId or liveSession.lessonPath which now contains lessonId)
    const dbLessonId = lessonId || liveSession?.lessonPath;
    let d: { title: string; cards: DeckCard[] } | null = null;

    if (dbLessonId) {
      try {
        const result = await getLesson({ lessonId: dbLessonId });
        if (result.data.lesson) {
          const { title, variants } = extractDeckVariants(result.data.lesson);
          d = generateDeckFromVariants(title, variants, shouldShuffle);
        }
      } catch (err) {
        console.warn("[DeckPlayer] Postgres load failed, trying YAML:", err);
      }
    }

    // YAML fallback removed — all content loads from Postgres

    if (!d) {
      console.error("[DeckPlayer] No lesson data available");
      setLoading(false);
      return;
    }

    setDeck(d);
    setDeckKey((k) => k + 1);
    setLoading(false);
    d.cards.slice(0, 6).forEach((c) => seenCards.current.add(c.id));
    requestAnimationFrame(() => setIntroPhase("playing"));
    setTimeout(() => setIntroPhase("done"), d.cards.length * 80 + 600);
  }, [lessonPath, lessonId, liveSession]);

  useEffect(() => { loadDeck(); }, [loadDeck]);

  if (loading || !deck) {
    return (
      <div className="deck-player deck-theme-v2">
        <div className="deck-loading">
          {liveSession ? "Joining session..." : "Generating deck..."}
        </div>
      </div>
    );
  }

  // Session ended by teacher
  if (live.ended) {
    return (
      <div className="deck-player deck-theme-v2">
        <div className="deck-summary">
          <h2 className="summary-title">Session Ended</h2>
          <p className="summary-subtitle">The teacher has ended this session.</p>
        </div>
      </div>
    );
  }

  const card = deck.cards[currentIndex];
  const rated = card ? ratings.has(card.id) : false;
  // In live mode, we only know about cards up to unlockedUpTo
  const effectiveTotal = live.isLive ? Math.min(live.unlockedUpTo + 1, deck.cards.length) : deck.cards.length;
  const isLast = currentIndex === effectiveTotal - 1;
  const allDone = currentIndex >= effectiveTotal;
  // In live mode, can't advance past unlocked boundary
  const lockedByTeacher = live.isLive && currentIndex + 1 > live.unlockedUpTo;

  const handleRate = (rating: number) => {
    if (!card) return;
    setRatings((prev) => new Map(prev).set(card.id, rating));
  };

  const next = () => {
    if (dismissingIndex !== null) return;
    if (allDone) return;
    if (lockedByTeacher) return;
    setDismissingIndex(currentIndex);
    const nextIndex = currentIndex + 1;
    // Pre-mark the card that will enter the visible window
    const enteringIndex = currentIndex + maxVisible;
    if (enteringIndex < deck.cards.length) {
      seenCards.current.add(deck.cards[enteringIndex].id);
    }
    setTimeout(() => {
      setDismissingIndex(null);
      setCurrentIndex(nextIndex >= effectiveTotal ? effectiveTotal : nextIndex);
      // Report progress to teacher
      if (live.isLive) live.reportProgress(nextIndex);
    }, 400);
  };

  // Summary screen (only shown in solo mode when all done, or live mode when all unlocked cards done)
  if (allDone && (!live.isLive || currentIndex >= deck.cards.length)) {
    const ratingValues = [...ratings.values()];
    const avg = ratingValues.length > 0
      ? (ratingValues.reduce((a, b) => a + b, 0) / ratingValues.length).toFixed(1)
      : "N/A";
    const counts = [0, 0, 0, 0, 0];
    ratingValues.forEach((r) => counts[r - 1]++);

    return (
      <div className="deck-player deck-theme-v2">
        <div className="deck-summary">
          <h2 className="summary-title">Deck Complete</h2>
          <p className="summary-subtitle">{deck.title}</p>
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-number">{deck.cards.length}</span>
              <span className="stat-label">Cards</span>
            </div>
            <div className="stat">
              <span className="stat-number">{ratingValues.length}</span>
              <span className="stat-label">Rated</span>
            </div>
            <div className="stat">
              <span className="stat-number">{avg}</span>
              <span className="stat-label">Avg Rating</span>
            </div>
          </div>
          <div className="summary-distribution">
            {["No clue", "Hard", "Okay", "Good", "Easy"].map((label, i) => (
              <div key={i} className="dist-row">
                <span className="dist-label">{i + 1} - {label}</span>
                <div className="dist-bar">
                  <div
                    className={`dist-fill dist-${i + 1}`}
                    style={{ width: `${ratingValues.length > 0 ? (counts[i] / ratingValues.length) * 100 : 0}%` }}
                  />
                </div>
                <span className="dist-count">{counts[i]}</span>
              </div>
            ))}
          </div>
          {!live.isLive && (
            <button className="deck-btn regenerate" onClick={loadDeck}>
              New Deck
            </button>
          )}
        </div>
      </div>
    );
  }

  // Waiting for teacher to unlock more cards
  if (allDone && live.isLive) {
    return (
      <div className="deck-player deck-theme-v2">
        <div className="deck-loading">
          Waiting for teacher to unlock next card...
        </div>
      </div>
    );
  }

  // Build visible stack
  const remaining = deck.cards
    .map((c, i) => ({ card: c, index: i }))
    .filter(({ index }) => index >= currentIndex && index !== dismissingIndex && index < effectiveTotal)
    .slice(0, maxVisible);

  const stackCards = [...remaining].reverse();

  return (
    <div className="deck-player">
      <div className="deck-header">
        <h2 className="deck-title">{deck.title}</h2>
        <div className="deck-progress">
          <span className="progress-current">{currentIndex + 1}</span>
          <span className="progress-sep">/</span>
          <span className="progress-total">{effectiveTotal}</span>
        </div>
      </div>

      <div className="deck-progress-bar">
        <div
          className="deck-progress-fill"
          style={{ width: `${((currentIndex + 1) / effectiveTotal) * 100}%` }}
        />
      </div>

      {live.isLive && (
        <div style={{
          textAlign: "center",
          fontSize: "0.75rem",
          color: live.connected ? "#2ecc71" : "#e74c3c",
          padding: "4px 0",
        }}>
          {live.connected ? "Connected to session" : "Reconnecting..."}
        </div>
      )}

      <div className="deck-card-area">
        <div className="deck-stack-container">
          {stackCards.map(({ card: c, index: i }) => {
            const depthFromTop = i - currentIndex;
            const isTopCard = depthFromTop === 0;
            const isIntro = introPhase === "playing";
            const physics = cardPhysics[i] ?? { rotation: 0, offsetX: 0 };
            const wasSeenBefore = seenCards.current.has(c.id);
            const shouldAnimate = isIntro && wasSeenBefore;

            return (
              <div
                key={c.id}
                className={`deck-stack-card ${shouldAnimate ? "intro" : "settled"} ${isTopCard ? "top-card" : "bg-card"}`}
                style={{
                  "--stack-depth": depthFromTop,
                  "--stack-spread": `${stackSpread}px`,
                  "--intro-delay": `${i * 80}ms`,
                  "--card-rotation": isTopCard ? "0deg" : `${physics.rotation.toFixed(2)}deg`,
                  "--card-drift-x": isTopCard ? "0px" : `${physics.offsetX.toFixed(1)}px`,
                } as React.CSSProperties}
              >
                <div className={`deck-stack-card-wrap ${!isTopCard ? "non-interactive" : ""}`}>
                  <DeckCardRenderer
                    card={c}
                    onRate={isTopCard ? handleRate : () => {}}
                  />
                </div>
              </div>
            );
          })}

          {dismissingIndex !== null && (
            <div className="deck-stack-card swiping-away">
              <div className="deck-stack-card-wrap non-interactive">
                <DeckCardRenderer
                  card={deck.cards[dismissingIndex]}
                  onRate={() => {}}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="deck-nav">
        {card.isSynthesis && (
          <span className="synthesis-badge">Synthesis</span>
        )}
        <button
          className="deck-btn primary"
          onClick={next}
          disabled={!rated || dismissingIndex !== null || lockedByTeacher}
        >
          {lockedByTeacher ? "Waiting for teacher..." : isLast ? "Finish" : "Next"}
        </button>
      </div>

    </div>
  );
}
