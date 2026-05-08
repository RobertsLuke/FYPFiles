import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useLessonList } from "../../../hooks/useLessonList";
import { getLesson } from "@dataconnect/generated";
import { extractDeckVariants } from "../../../lib/lesson-mapper";
import { generateDeckFromVariants } from "../../../arthur/decks/deck-generator";
import type { CardSummary } from "../hooks/useSession";

interface Props {
  onStart: (lessonId: string, lessonTitle: string, cards: CardSummary[]) => void;
  sessionId: string | null;
  studentCount: number;
}

export function SessionSetup({ onStart, sessionId, studentCount }: Props) {
  const { lessons, loading: lessonsLoading } = useLessonList();
  const [selectedId, setSelectedId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set default selection once lessons load
  if (!selectedId && lessons.length > 0) {
    setSelectedId(lessons[0].id);
  }

  const handleStart = async () => {
    if (!selectedId) return;
    setLoading(true);
    setError(null);
    try {
      const result = await getLesson({ lessonId: selectedId });
      const lesson = result.data.lesson;
      if (!lesson) {
        setError("Lesson not found in database.");
        setLoading(false);
        return;
      }

      // Build cards using the SAME logic the student DeckPlayer uses
      // No shuffle for live sessions — teacher controls order
      const { title, variants } = extractDeckVariants(lesson);
      const deck = generateDeckFromVariants(title, variants, false);

      const cards: CardSummary[] = deck.cards.map((c) => ({
        id: c.id,
        type: c.variant.type,
        question: c.variant.question || `${c.variant.type} card`,
      }));

      onStart(selectedId, lesson.title, cards);
    } catch (e) {
      console.error("Failed to load lesson:", e);
      setError("Couldn't load lesson from database.");
    }
    setLoading(false);
  };

  if (sessionId) {
    const joinUrl = `${window.location.origin}/join/${sessionId}`;
    return (
      <div className="kw-session-setup-card">
        <div className="kw-session-qr-wrap">
          <h2 className="kw-session-h2">Session active</h2>
          <div className="kw-session-qr">
            <QRCodeSVG value={joinUrl} size={220} bgColor="transparent" fgColor="var(--fg-primary)" />
          </div>
          <div className="kw-session-code">{sessionId}</div>
          <div className="kw-session-url">{joinUrl}</div>
          <div className="kw-session-count">
            <span className="kw-session-count-num">{studentCount}</span>
            <span className="kw-session-count-label">student{studentCount === 1 ? "" : "s"} connected</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="kw-session-setup-card">
      <h2 className="kw-session-h2">Start a live session</h2>
      <p className="kw-session-desc">Pick a lesson deck. Students join by scanning the QR or entering the session code.</p>
      <label className="kw-session-label">Lesson</label>
      <select
        className="kw-session-select"
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        disabled={lessonsLoading}
      >
        {lessonsLoading && <option>Loading lessons...</option>}
        {lessons.map((l) => (
          <option key={l.id} value={l.id}>{l.title}</option>
        ))}
      </select>
      {error && <div className="kw-session-error">{error}</div>}
      <button
        className="kw-teach-btn kw-teach-btn-ok kw-session-start"
        onClick={handleStart}
        disabled={loading || lessonsLoading || !selectedId}
      >
        {loading ? "Loading…" : "Start session"}
      </button>
    </div>
  );
}
