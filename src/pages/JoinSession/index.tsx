import { useState } from "react";
import { DeckPlayer } from "../../arthur/decks/deck/DeckPlayer";
import { useAuth } from "../../contexts/AuthContext";
import type { LiveSessionConfig } from "../../arthur/decks/hooks/useLiveSession";
import "./styles.css";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:3001";

interface Props {
  sessionCode: string;
  onExit: () => void;
}

export function JoinSession({ sessionCode, onExit }: Props) {
  const { profile } = useAuth();
  const [name, setName] = useState(profile?.name ?? "");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoin = async () => {
    if (!name.trim()) return;
    setError(null);

    // Verify the session exists via REST before opening a WebSocket
    try {
      const serverBase = WS_URL.replace(/^ws/, "http");
      const res = await fetch(`${serverBase}/api/session/${sessionCode}`);
      if (!res.ok) {
        setError("Session not found. Check the code and try again.");
        return;
      }
      setJoined(true);
    } catch {
      setError("Can't reach the session server. Try again in a moment.");
    }
  };

  if (joined) {
    const liveConfig: LiveSessionConfig = {
      serverUrl: WS_URL,
      sessionId: sessionCode,
      studentName: name.trim(),
      lessonPath: "", // Not used — lesson loaded from session
    };

    return (
      <DeckPlayer
        liveSession={liveConfig}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="kw-join">
      <div className="kw-join-card">
        <div className="kw-join-logo">K</div>
        <h1 className="kw-join-title">Join session</h1>
        <div className="kw-join-code">{sessionCode}</div>

        <input
          type="text"
          className="kw-join-input"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleJoin()}
          autoFocus
        />

        {error && <div className="kw-join-error">{error}</div>}

        <button
          className="kw-join-btn"
          onClick={handleJoin}
          disabled={!name.trim()}
        >
          Join
        </button>

        <button className="kw-join-back" onClick={onExit}>
          Cancel
        </button>
      </div>
    </div>
  );
}
