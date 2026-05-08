import { useCallback, useEffect, useMemo, useState } from "react";
import { useTutorSession } from "./hooks/useTutorSession";
import {
  setVerbosity as setGlobalVerbosity,
  setBulletMode as setGlobalBulletMode,
  type Verbosity,
} from "./prompts/character-card";
import { LessonLayout } from "./lesson/LessonLayout";
import { FramelessChat } from "./lesson/FramelessChat";
import { PillInput } from "./lesson/PillInput";
import { SettingsDropdown } from "./lesson/SettingsDropdown";
import type { Chip } from "./lesson/ChipRail";
import { useLesson } from "../hooks/useLesson";
import { useAuth } from "../contexts/AuthContext";
import { DeckPlayer } from "./decks/deck/DeckPlayer";

interface Props {
  lessonId: string;
  onExit: () => void;
}

const DEFS_KEY = "arthur-definitions-enabled";
const VERBOSITY_KEY = "arthur-verbosity";
const BULLET_KEY = "arthur-bullet-mode";

function initialDefs(): boolean { return localStorage.getItem(DEFS_KEY) !== "false"; }
function initialVerbosity(): Verbosity {
  const s = localStorage.getItem(VERBOSITY_KEY);
  return s === "concise" || s === "standard" || s === "detailed" ? s : "concise";
}
function initialBullet(): boolean { return localStorage.getItem(BULLET_KEY) !== "false"; }

setGlobalVerbosity(initialVerbosity());
setGlobalBulletMode(initialBullet());

export function LessonRunner({ lessonId, onExit }: Props) {
  const { lesson } = useLesson(lessonId);
  const { user } = useAuth();
  const session = useTutorSession(lesson, user?.uid ?? "anonymous");
  const {
    messages, isLoading, isComplete, glossary, blurBeforeIndex,
    sendMessage, sendComponentAnswer, isAwaitingComponentAnswer,
    sessionProgress,
  } = session;
  const [showDeck, setShowDeck] = useState(false);

  // If user clicked "Review with deck", show the DeckPlayer
  if (showDeck) {
    return <DeckPlayer lessonId={lessonId} onExit={() => setShowDeck(false)} />;
  }

  const [defs, setDefs] = useState<boolean>(initialDefs);
  const [verbosity, setVerbosity] = useState<Verbosity>(initialVerbosity);
  const [bullet, setBullet] = useState<boolean>(initialBullet);

  const [theme, setTheme] = useState<"light" | "dark">(
    () => (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "light",
  );
  useEffect(() => {
    const obs = new MutationObserver(() => {
      const t = document.documentElement.getAttribute("data-theme");
      if (t === "light" || t === "dark") setTheme(t);
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("kasm-appearance", next);
    setTheme(next);
  }, [theme]);

  const toggleDefinitions = useCallback(() => {
    setDefs((p) => { localStorage.setItem(DEFS_KEY, String(!p)); return !p; });
  }, []);
  const handleSetVerbosity = useCallback((v: Verbosity) => {
    setVerbosity(v); setGlobalVerbosity(v); localStorage.setItem(VERBOSITY_KEY, v);
  }, []);
  const toggleBullet = useCallback(() => {
    setBullet((p) => {
      const n = !p;
      setGlobalBulletMode(n);
      localStorage.setItem(BULLET_KEY, String(n));
      return n;
    });
  }, []);

  // Map session progress nodes → chip rail.
  const chips: Chip[] = useMemo(() => {
    if (!sessionProgress) return [];
    const cur = sessionProgress.currentNodeIndex;
    return sessionProgress.nodeProgress.map((n, i) => ({
      label: n.nodeTitle,
      status: n.progress >= 1 ? "done" : i === cur ? "active" : "upcoming",
    }));
  }, [sessionProgress]);

  return (
    <LessonLayout
      onBack={onExit}
      chips={chips}
      settingsSlot={
        <SettingsDropdown
          theme={theme}
          onToggleTheme={toggleTheme}
          definitionsEnabled={defs}
          onToggleDefinitions={toggleDefinitions}
          bulletMode={bullet}
          onToggleBulletMode={toggleBullet}
          verbosity={verbosity}
          onSetVerbosity={handleSetVerbosity}
        />
      }
      input={
        <PillInput
          onSend={sendMessage}
          disabled={isLoading || isAwaitingComponentAnswer}
        />
      }
    >
      <FramelessChat
        messages={messages}
        isLoading={isLoading}
        glossary={defs ? glossary : undefined}
        onComponentAnswer={sendComponentAnswer}
        blurBeforeIndex={blurBeforeIndex}
      />
      {isComplete && (
        <div style={{
          margin: "16px 0 32px",
          padding: "16px 20px",
          background: "var(--bg-raised, #1a1a22)",
          border: "1px solid var(--accent, #4ea3ff)",
          borderRadius: "14px",
          textAlign: "center",
        }}>
          <div style={{ fontSize: 13, color: "var(--fg-secondary, #c5c7d0)", marginBottom: 10 }}>
            Ready to practise what you've learned?
          </div>
          <button
            onClick={() => setShowDeck(true)}
            style={{
              padding: "10px 24px",
              fontSize: 14,
              fontWeight: 600,
              border: "none",
              borderRadius: 10,
              background: "var(--accent, #4ea3ff)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Review with deck →
          </button>
        </div>
      )}
    </LessonLayout>
  );
}

export default LessonRunner;
