import { QRCodeSVG } from "qrcode.react";
import type { CardSummary, StudentState } from "../hooks/useSession";

const TYPE_COLORS: Record<string, string> = {
  cover: "#6c63ff",
  quiz: "#e67e22",
  "fill-blank": "#19c37d",
  "classic-flashcard": "#4ea3ff",
  "short-answer": "#9b59b6",
  "drag-match": "#ef4444",
  "drag-match-full": "#ef4444",
};

interface Props {
  cards: CardSummary[];
  unlockedUpTo: number;
  students: StudentState[];
  sessionId: string;
  onUnlockNext: () => void;
  onUnlockUpTo: (index: number) => void;
  onEndSession: () => void;
}

export function ControlPanel({
  cards,
  unlockedUpTo,
  students,
  sessionId,
  onUnlockNext,
  onUnlockUpTo,
  onEndSession,
}: Props) {
  const joinUrl = `${window.location.origin}/join/${sessionId}`;
  const allUnlocked = unlockedUpTo >= cards.length - 1;

  return (
    <div className="kw-session-control">
      <div className="kw-session-control-main">
        <div className="kw-session-control-head">
          <h2 className="kw-session-h2">Card control</h2>
          <div className="kw-session-unlock-status">{unlockedUpTo + 1} / {cards.length} unlocked</div>
        </div>

        <button
          className="kw-teach-btn kw-teach-btn-ok kw-session-unlock-next"
          onClick={onUnlockNext}
          disabled={allUnlocked}
        >
          {allUnlocked ? "All cards unlocked" : `Unlock card ${unlockedUpTo + 2}`}
        </button>

        <div className="kw-session-card-list">
          {cards.map((card, i) => {
            const isUnlocked = i <= unlockedUpTo;
            const isCurrent = i === unlockedUpTo;
            const color = TYPE_COLORS[card.type] || "#888";
            const cls = [
              "kw-session-card-row",
              isUnlocked ? "is-unlocked" : "is-locked",
              isCurrent ? "is-current" : "",
            ].filter(Boolean).join(" ");
            return (
              <button
                key={card.id}
                className={cls}
                onClick={() => !isUnlocked && onUnlockUpTo(i)}
                disabled={isUnlocked}
                title={isUnlocked ? "Unlocked" : "Click to unlock up to here"}
              >
                <span className="kw-session-card-idx">{i + 1}</span>
                <span className="kw-session-card-badge" style={{ background: color }}>{card.type}</span>
                <span className="kw-session-card-q">
                  {card.question.length > 60 ? card.question.slice(0, 60) + "…" : card.question}
                </span>
                <span className="kw-session-card-lock">{isUnlocked ? "✓" : "🔒"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <aside className="kw-session-side">
        <div className="kw-session-side-qr">
          <QRCodeSVG value={joinUrl} size={140} bgColor="transparent" fgColor="var(--fg-primary)" />
          <div className="kw-session-code">{sessionId}</div>
          <div className="kw-session-url-small">{joinUrl}</div>
        </div>

        <div className="kw-session-side-students">
          <div className="kw-session-side-title">Students <span>({students.length})</span></div>
          {students.length === 0 ? (
            <p className="kw-session-no-students">Waiting for students to join…</p>
          ) : (
            <div className="kw-session-student-list">
              {students.map((s) => (
                <div key={s.name} className="kw-session-student-row">
                  <div className="kw-session-student-row-head">
                    <span className="kw-session-student-name">{s.name}</span>
                    <span className="kw-session-student-progress">Card {s.currentCard + 1}</span>
                  </div>
                  <div className="kw-session-student-bar">
                    <div
                      className="kw-session-student-bar-fill"
                      style={{ width: `${cards.length > 0 ? ((s.currentCard + 1) / cards.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="kw-session-end-btn" onClick={onEndSession}>End session</button>
      </aside>
    </div>
  );
}
