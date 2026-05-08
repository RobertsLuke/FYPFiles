import type { Verbosity } from "../../prompts/character-card";

interface Props {
  open: boolean;
  onClose: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  definitionsEnabled: boolean;
  onToggleDefinitions: () => void;
  verbosity: Verbosity;
  onSetVerbosity: (v: Verbosity) => void;
  bulletMode: boolean;
  onToggleBulletMode: () => void;
}

const VERBOSITY_LABELS: Record<Verbosity, { label: string; description: string }> = {
  concise: { label: "Concise", description: "Short and direct. Minimal analogies." },
  standard: { label: "Standard", description: "Clear explanations with examples." },
  detailed: { label: "Detailed", description: "Thorough with analogies and connections." },
};

const VERBOSITY_OPTIONS: Verbosity[] = ["concise", "standard", "detailed"];

export function SettingsModal({
  open,
  onClose,
  theme,
  onToggleTheme,
  definitionsEnabled,
  onToggleDefinitions,
  verbosity,
  onSetVerbosity,
  bulletMode,
  onToggleBulletMode,
}: Props) {
  if (!open) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="settings-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="settings-body">
          <label className="settings-row">
            <span className="settings-label">Dark mode</span>
            <button
              className={`toggle-switch ${theme === "dark" ? "active" : ""}`}
              onClick={onToggleTheme}
              role="switch"
              aria-checked={theme === "dark"}
            >
              <span className="toggle-knob" />
            </button>
          </label>

          <label className="settings-row">
            <span className="settings-label">Glossary definitions</span>
            <button
              className={`toggle-switch ${definitionsEnabled ? "active" : ""}`}
              onClick={onToggleDefinitions}
              role="switch"
              aria-checked={definitionsEnabled}
            >
              <span className="toggle-knob" />
            </button>
          </label>

          <label className="settings-row">
            <span className="settings-label">Bullet mode</span>
            <button
              className={`toggle-switch ${bulletMode ? "active" : ""}`}
              onClick={onToggleBulletMode}
              role="switch"
              aria-checked={bulletMode}
            >
              <span className="toggle-knob" />
            </button>
          </label>

          <div className="settings-row verbosity-setting">
            <span className="settings-label">Arthur's detail level</span>
            <div className="verbosity-options">
              {VERBOSITY_OPTIONS.map((v) => (
                <button
                  key={v}
                  className={`verbosity-btn ${verbosity === v ? "active" : ""}`}
                  onClick={() => onSetVerbosity(v)}
                >
                  <span className="verbosity-btn-label">{VERBOSITY_LABELS[v].label}</span>
                  <span className="verbosity-btn-desc">{VERBOSITY_LABELS[v].description}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
