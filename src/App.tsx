import { useState, useCallback, useEffect, type FormEvent } from "react";
import { useAuth } from "./contexts/AuthContext";

function MobileLogin() {
  const { login, register, loginWithGoogle } = useAuth();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "register") {
        await register(email, password, name);
      } else {
        await login(email, password);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg.replace(/^Firebase:\s*/i, "").replace(/\s*\(auth\/.*\)\.*$/, ""));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err: unknown) {
      console.error("[Login] Google sign-in error:", err);
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Logo size="lg" />
          <div style={{ fontSize: 18, fontWeight: 600, marginTop: 16 }}>{mode === "signin" ? "Sign in to KASM" : "Create account"}</div>
        </div>
        {error && <div style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", fontSize: 13, padding: "8px 12px", borderRadius: 8, marginBottom: 12 }}>{error}</div>}
        <button onClick={handleGoogle} disabled={busy}
          style={{ width: "100%", padding: "12px", fontSize: 14, fontWeight: 600, border: "1px solid var(--divider, #333)", borderRadius: 10, background: "var(--bg-raised, #1a1a22)", color: "var(--fg-primary, #fff)", cursor: "pointer", marginBottom: 16, opacity: busy ? 0.5 : 1 }}>
          Continue with Google
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, color: "var(--fg-muted, #888)", fontSize: 12 }}>
          <div style={{ flex: 1, height: 1, background: "var(--divider, #333)" }} />
          <span>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--divider, #333)" }} />
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {mode === "register" && (
            <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required
              style={{ padding: "10px 12px", fontSize: 14, border: "1px solid var(--divider, #333)", borderRadius: 8, background: "var(--bg-inset, #121218)", color: "var(--fg-primary, #fff)" }} />
          )}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email"
            style={{ padding: "10px 12px", fontSize: 14, border: "1px solid var(--divider, #333)", borderRadius: 8, background: "var(--bg-inset, #121218)", color: "var(--fg-primary, #fff)" }} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
            style={{ padding: "10px 12px", fontSize: 14, border: "1px solid var(--divider, #333)", borderRadius: 8, background: "var(--bg-inset, #121218)", color: "var(--fg-primary, #fff)" }} />
          <button type="submit" disabled={busy}
            style={{ padding: "10px", fontSize: 14, fontWeight: 600, border: "none", borderRadius: 8, background: "var(--accent, #4ea3ff)", color: "#fff", cursor: "pointer", opacity: busy ? 0.5 : 1 }}>
            {busy ? "..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--fg-muted, #888)" }}>
          {mode === "signin" ? (
            <>Don't have an account? <button onClick={() => { setMode("register"); setError(null); }} style={{ background: "none", border: "none", color: "var(--accent, #4ea3ff)", fontSize: 13, cursor: "pointer" }}>Create one</button></>
          ) : (
            <>Already have an account? <button onClick={() => { setMode("signin"); setError(null); }} style={{ background: "none", border: "none", color: "var(--accent, #4ea3ff)", fontSize: 13, cursor: "pointer" }}>Sign in</button></>
          )}
        </div>
      </div>
    </div>
  );
}
import { useTutorSession } from "./hooks/useTutorSession";
import { useTheme } from "./hooks/useTheme";
import type { Verbosity } from "./prompts/character-card";
import { setVerbosity as setGlobalVerbosity, setBulletMode as setGlobalBulletMode } from "./prompts/character-card";
import { ChatWindow } from "./components/chat/ChatWindow";
import { StudentInput } from "./components/chat/StudentInput";
import { StateIndicator } from "./components/chat/StateIndicator";
import { SettingsModal } from "./components/chat/SettingsModal";
import { DeckPlayer } from "./decks/deck/DeckPlayer";
import { ARPreview } from "./components/ARPreview";
import { useAR } from "./ar/useAR";
import { listLessons } from "@dataconnect/generated";
import type { LiveSessionConfig } from "./decks/hooks/useLiveSession";
import { AppShell } from "./shell/AppShell";
import type { NavTab } from "./shell/BottomNav";
import { Home } from "./pages/Home/Home";
import { Library } from "./pages/Library/Library";
import { Decks } from "./pages/Decks/Decks";
import { Stats } from "./pages/Stats/Stats";
import { Profile } from "./pages/Profile/Profile";
import { Icon } from "./components/ui/Icon";
import { Logo } from "./components/ui/Logo";
import "./styles/global.css";
import "./styles/tokens.css";            /* after global — wins cascade */
import "./styles/chat.css";
import "./styles/chat-theme-v2.css";
import "./styles/dashboard.css";
import "./decks/teaching/teaching-theme-v2.css";
import "./App.css";

const DEFS_STORAGE_KEY = "arthur-definitions-enabled";
const VERBOSITY_STORAGE_KEY = "arthur-verbosity";
const BULLET_MODE_STORAGE_KEY = "arthur-bullet-mode";
// profile?.name ?? "Student" now comes from Firebase Auth profile

function getInitialDefs(): boolean {
  const stored = localStorage.getItem(DEFS_STORAGE_KEY);
  if (stored === "false") return false;
  return true;
}

function getInitialVerbosity(): Verbosity {
  const stored = localStorage.getItem(VERBOSITY_STORAGE_KEY);
  if (stored === "concise" || stored === "standard" || stored === "detailed") return stored;
  return "standard";
}

function getInitialBulletMode(): boolean {
  return localStorage.getItem(BULLET_MODE_STORAGE_KEY) === "true";
}

setGlobalVerbosity(getInitialVerbosity());
setGlobalBulletMode(getInitialBulletMode());

export default function App() {
  const { user, profile, loading: authLoading } = useAuth();
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const {
    messages, currentState, isLoading, isComplete, isAwaitingComponentAnswer,
    blurBeforeIndex, sendMessage, sendComponentAnswer, restart, glossary,
  } = useTutorSession(selectedLesson ?? undefined);
  const { theme, toggleTheme, setTheme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [definitionsEnabled, setDefinitionsEnabled] = useState(getInitialDefs);
  const [verbosity, setVerbosity] = useState<Verbosity>(getInitialVerbosity);
  const [bulletMode, setBulletMode] = useState(getInitialBulletMode);
  const [tab, setTab] = useState<NavTab>("home");
  const [inChat, setInChat] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [deckLessonPath, setDeckLessonPath] = useState<string | null>(null);
  const [liveSession, setLiveSession] = useState<LiveSessionConfig | null>(null);

  const [showAR, setShowAR] = useState(false);
  const { startAR, stopAR, openCurrentLesson, joinByCode, marker, zoom, qrError } = useAR({
    onLessonDetected: async (searchTerm) => {
      // Look up the lesson ID from Postgres by matching the marker's search term
      try {
        const result = await listLessons();
        const match = result.data.lessons.find((l) =>
          l.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (match) {
          // Open as a deck for the detected lesson
          setDeckLessonPath(match.id);
          setShowAR(false);
          setInChat(false);
          setTab("decks");
        } else {
          console.warn("[AR] No lesson found matching:", searchTerm);
        }
      } catch (err) {
        console.error("[AR] Failed to look up lesson:", err);
      }
    },
    onSessionDetected: (config) => {
      setLiveSession(config);
      setDeckLessonPath(config.lessonPath);
      setShowAR(false);
      setInChat(false);
      setTab("decks");
    },
    studentName: profile?.name ?? "Student",
  });

  // Apply theme attribute at the html level (tokens key off [data-theme])
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleDefinitions = useCallback(() => {
    setDefinitionsEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(DEFS_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  const handleSetVerbosity = useCallback((v: Verbosity) => {
    setVerbosity(v);
    setGlobalVerbosity(v);
    localStorage.setItem(VERBOSITY_STORAGE_KEY, v);
  }, []);

  const handleToggleBulletMode = useCallback(() => {
    setBulletMode((prev) => {
      const next = !prev;
      setGlobalBulletMode(next);
      localStorage.setItem(BULLET_MODE_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  const handleStartAR = () => {
    setShowAR(true);
    startAR();
  };
  const handleCloseAR = () => {
    stopAR();
    setShowAR(false);
  };

  const handleSelectLesson = (_path: string) => {
    // While content is in flux, every lesson/deck routes to the Microscopy
    // content we designed the new UI with. Swap back to `_path` later.
    setSelectedLesson("/data/microscopy.yaml");
    setInChat(true);
  };
  const handleExitChat = () => {
    setInChat(false);
  };

  // Auth gate
  if (authLoading) {
    return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>Loading...</div>;
  }
  if (!user) {
    return <MobileLogin />;
  }

  // AR is an overlay — render it above everything and suppress the shell.
  if (showAR) {
    return (
      <ARPreview
        marker={marker}
        zoom={zoom}
        qrError={qrError}
        onOpenLesson={openCurrentLesson}
        onClose={handleCloseAR}
        onJoinByCode={joinByCode}
      />
    );
  }

  // Chat view — full-screen (shell hidden), back button in its own header.
  if (inChat) {
    return (
      <AppShell
        userName={profile?.name ?? "Student"}
        activeTab={tab}
        onTabChange={(t) => { setInChat(false); setTab(t); }}
        onScan={handleStartAR}
        onProfileClick={() => setShowProfile(true)}
        hideBrand
        hideNav
      >
        <div className="kasm-chat-header">
          <button className="kasm-icon-btn" onClick={handleExitChat} aria-label="Back">
            <Icon name="chevron.left" size={22} />
          </button>
          <StateIndicator state={currentState} />
          <button className="kasm-icon-btn" onClick={() => setSettingsOpen(true)} aria-label="Settings">
            <Icon name="gear" size={20} />
          </button>
          {isComplete && (
            <button className="kasm-icon-btn" onClick={restart} aria-label="Restart">
              <Icon name="arrow.triangle.2.circlepath" size={20} />
            </button>
          )}
        </div>
        <main className="chat-container">
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            glossary={definitionsEnabled ? glossary : undefined}
            onComponentAnswer={sendComponentAnswer}
            blurBeforeIndex={blurBeforeIndex}
          />
        </main>
        <footer className="input-container">
          <StudentInput
            onSend={sendMessage}
            disabled={isLoading || isComplete || isAwaitingComponentAnswer}
          />
        </footer>
        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          definitionsEnabled={definitionsEnabled}
          onToggleDefinitions={toggleDefinitions}
          verbosity={verbosity}
          onSetVerbosity={handleSetVerbosity}
          bulletMode={bulletMode}
          onToggleBulletMode={handleToggleBulletMode}
        />
      </AppShell>
    );
  }

  // Profile is a fullscreen page overlay (still keeps nav)
  if (showProfile) {
    return (
      <AppShell
        userName={profile?.name ?? "Student"}
        activeTab={tab}
        onTabChange={(t) => { setShowProfile(false); setTab(t); }}
        onScan={handleStartAR}
        onProfileClick={() => setShowProfile(false)}
        hideBrand
      >
        <div className="kasm-chat-header">
          <button className="kasm-icon-btn" onClick={() => setShowProfile(false)} aria-label="Back">
            <Icon name="chevron.left" size={22} />
          </button>
          <div style={{ flex: 1, textAlign: "center", fontSize: 14, fontWeight: 600 }}>Profile</div>
          <div style={{ width: 36 }} />
        </div>
        <Profile
          userName={profile?.name ?? "Student"}
          email="luke.roberts@kasm.app"
          institution="KASM"
          theme={theme}
          onSetTheme={setTheme}
        />
      </AppShell>
    );
  }

  return (
    <AppShell
      userName={profile?.name ?? "Student"}
      activeTab={tab}
      onTabChange={setTab}
      onScan={handleStartAR}
      onProfileClick={() => setShowProfile(true)}
    >
      {tab === "home" && (
        <Home
          onResumeLesson={handleSelectLesson}
          onBrowseLibrary={() => setTab("library")}
          onJoinLive={() => setTab("library")}
        />
      )}
      {tab === "library" && <Library onOpenLesson={handleSelectLesson} />}
      {tab === "decks" && (
        deckLessonPath ? (
          <>
            <div className="kasm-chat-header">
              <button className="kasm-icon-btn" onClick={() => setDeckLessonPath(null)} aria-label="Back">
                <Icon name="chevron.left" size={22} />
              </button>
              <div style={{ flex: 1, textAlign: "center", fontSize: 14, fontWeight: 600 }}>Deck</div>
              <div style={{ width: 36 }} />
            </div>
            <DeckPlayer lessonId={deckLessonPath} liveSession={liveSession ?? undefined} />
          </>
        ) : (
          <Decks onOpenDeck={() => setDeckLessonPath("/data/microscopy.yaml")} />
        )
      )}
      {tab === "stats" && <Stats />}
    </AppShell>
  );
}
