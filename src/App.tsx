import { useEffect, useState } from "react";
import { TopNav, type NavSection } from "./components/shell/TopNav";
import { Home } from "./pages/Home";
import { Learn } from "./pages/Learn";
import { Teach } from "./pages/Teach";
import { Session } from "./pages/Session";
import { Store } from "./pages/Store";
import { Analyse } from "./pages/Analyse";
import { TeachingAnalysis } from "./pages/TeachingAnalysis";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";
import { JoinSession } from "./pages/JoinSession";
import { useAuth } from "./contexts/AuthContext";

type Appearance = "light" | "dark" | "auto";

function resolveTheme(a: Appearance): "light" | "dark" {
  if (a === "auto") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return a;
}

/** Check if the URL is a /join/:code deep link from a QR code scan. */
function getJoinCode(): string | null {
  const match = window.location.pathname.match(/^\/join\/([A-Z0-9]{4,8})$/i);
  return match ? match[1].toUpperCase() : null;
}

export function App() {
  const { user, roles, loading } = useAuth();
  const [section, setSection] = useState<NavSection>("home");
  const [joinCode, setJoinCode] = useState<string | null>(() => getJoinCode());
  const [appearance, setAppearance] = useState<Appearance>(() => {
    const stored = localStorage.getItem("kasm-appearance");
    if (stored === "light" || stored === "dark" || stored === "auto") return stored;
    return "auto";
  });

  useEffect(() => {
    const theme = resolveTheme(appearance);
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("kasm-appearance", appearance);
  }, [appearance]);

  // Role bounce removed — all authenticated users can access Teach/Session

  // ── Auth gate ─────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "var(--bg-page)" }}>
        <div style={{ color: "var(--fg-muted)", fontSize: 14 }}>Loading...</div>
      </div>
    );
  }

  if (!user) return <Login />;

  // ── Student join flow (from QR code scan) ─────────────────────────
  if (joinCode) {
    return (
      <JoinSession
        sessionCode={joinCode}
        onExit={() => {
          setJoinCode(null);
          // Clean the URL back to /
          window.history.replaceState({}, "", "/");
        }}
      />
    );
  }

  // ── Authenticated app ─────────────────────────────────────────────
  return (
    <div className="kw-app">
      <TopNav
        active={section}
        roles={roles}
        onChange={setSection}
        onProfileClick={() => setSection("profile")}
        onSettingsClick={() => setAppearance((a) => (a === "dark" ? "light" : "dark"))}
      />
      <main>
        {section === "home" && <Home />}
        {section === "learn" && <Learn />}
        {section === "teach" && <Teach onNewSession={() => setSection("session")} />}
        {section === "session" && <Session onExit={() => setSection("teach")} />}
        {section === "store" && <Store />}
        {section === "analyse" && <Analyse />}
        {section === "teaching-analysis" && <TeachingAnalysis />}
        {section === "profile" && (
          <Profile
            appearance={appearance}
            onAppearanceChange={setAppearance}
          />
        )}
      </main>
    </div>
  );
}
