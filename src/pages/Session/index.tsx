import { useState } from "react";
import { useSession, type CardSummary } from "./hooks/useSession";
import { SessionSetup } from "./components/SessionSetup";
import { ControlPanel } from "./components/ControlPanel";
import "../Teach/styles.css";
import "./styles.css";

interface SessionProps {
  onExit: () => void;
}

export function Session({ onExit }: SessionProps) {
  const session = useSession();
  const [cards, setCards] = useState<CardSummary[]>([]);

  const handleStart = (lessonId: string, lessonTitle: string, deckCards: CardSummary[]) => {
    setCards(deckCards);
    session.createSession(lessonId, lessonTitle, deckCards);
  };

  const handleEnd = () => {
    session.endSession();
    setCards([]);
  };

  const inSession = session.sessionId && cards.length > 0;

  return (
    <div className="kw-session-root">
      <div className="kw-session-head">
        <div>
          <div className="kw-session-head-title">Session</div>
          <div className="kw-session-head-sub">
            {inSession
              ? "Live now. Unlock cards as the class moves through them."
              : "Pick a lesson to begin a live, teacher-paced classroom session."}
          </div>
        </div>
        <div className="kw-session-head-actions">
          <span className="kw-session-conn" data-connected={session.connected}>
            <span className="kw-session-conn-dot" />
            {session.connected ? "Server connected" : "Server offline"}
          </span>
          <button className="kw-teach-btn kw-teach-btn-ghost" onClick={onExit}>
            ← Back to Teach
          </button>
        </div>
      </div>

      {inSession ? (
        <ControlPanel
          cards={cards}
          unlockedUpTo={session.unlockedUpTo}
          students={session.students}
          sessionId={session.sessionId!}
          onUnlockNext={session.unlockNext}
          onUnlockUpTo={session.unlockUpTo}
          onEndSession={handleEnd}
        />
      ) : (
        <SessionSetup
          onStart={handleStart}
          sessionId={session.sessionId}
          studentCount={session.students.length}
        />
      )}
    </div>
  );
}
