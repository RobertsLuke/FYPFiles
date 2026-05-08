import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import "./styles.css";

const isElectron = /electron/i.test(navigator.userAgent);

type Mode = "signin" | "register";

export function Login() {
  const { login, register, loginWithGoogle } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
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
      // Strip Firebase prefix for cleaner display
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
    } catch {
      // Google popup often throws benign errors but auth succeeds via onAuthStateChanged
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kw-login">
      <div className="kw-login-card">
        <div className="kw-login-logo">K</div>
        <h1 className="kw-login-title">
          {mode === "signin" ? "Sign in to KASM" : "Create your account"}
        </h1>

        {error && <div className="kw-login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="kw-login-form">
          {mode === "register" && (
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={mode === "register" ? "new-password" : "current-password"}
          />
          <button type="submit" className="kw-login-submit" disabled={busy}>
            {busy ? "..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        {!isElectron && (
          <>
            <div className="kw-login-divider"><span>or</span></div>
            <button
              className="kw-login-google"
              onClick={handleGoogle}
              disabled={busy}
            >
              Continue with Google
            </button>
          </>
        )}

        <p className="kw-login-switch">
          {mode === "signin" ? (
            <>
              Don't have an account?{" "}
              <button onClick={() => { setMode("register"); setError(null); }}>
                Create one
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button onClick={() => { setMode("signin"); setError(null); }}>
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
