import { useEffect, useRef, useState } from "react";
import type { Verbosity } from "../prompts/character-card";

interface Props {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  definitionsEnabled: boolean;
  onToggleDefinitions: () => void;
  bulletMode: boolean;
  onToggleBulletMode: () => void;
  verbosity: Verbosity;
  onSetVerbosity: (v: Verbosity) => void;
}

const VERBOSITY_OPTIONS: { key: Verbosity; label: string; desc: string }[] = [
  { key: "concise", label: "Concise", desc: "Short and direct. Minimal analogies." },
  { key: "standard", label: "Standard", desc: "Clear explanations with examples." },
  { key: "detailed", label: "Detailed", desc: "Thorough with analogies and connections." },
];

/**
 * Locked settings dropdown from lesson-panels-v2. Anchored to the gear button
 * in the chat header; closes on outside click.
 */
export function SettingsDropdown(props: Props) {
  const [open, setOpen] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!hostRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <div className="lesson-settings-host" ref={hostRef}>
      <button
        type="button"
        className="lesson-icon-btn"
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        aria-label="Settings"
      >
        ⚙︎
      </button>
      <div className={`lesson-settings-menu${open ? " open" : ""}`} onClick={(e) => e.stopPropagation()}>
        <h6>Display</h6>
        <label className="lesson-settings-row">
          <span>Dark mode</span>
          <button
            type="button"
            className={`lesson-toggle${props.theme === "dark" ? " on" : ""}`}
            onClick={props.onToggleTheme}
            role="switch"
            aria-checked={props.theme === "dark"}
          />
        </label>
        <label className="lesson-settings-row">
          <span>Glossary definitions</span>
          <button
            type="button"
            className={`lesson-toggle${props.definitionsEnabled ? " on" : ""}`}
            onClick={props.onToggleDefinitions}
            role="switch"
            aria-checked={props.definitionsEnabled}
          />
        </label>
        <label className="lesson-settings-row">
          <span>Bullet mode</span>
          <button
            type="button"
            className={`lesson-toggle${props.bulletMode ? " on" : ""}`}
            onClick={props.onToggleBulletMode}
            role="switch"
            aria-checked={props.bulletMode}
          />
        </label>

        <h6 style={{ marginTop: 4 }}>Arthur's detail level</h6>
        <div className="lesson-verbosity">
          {VERBOSITY_OPTIONS.map(({ key, label, desc }) => (
            <button
              key={key}
              type="button"
              className={`lesson-verbosity-btn${props.verbosity === key ? " active" : ""}`}
              onClick={() => props.onSetVerbosity(key)}
            >
              <span className="lesson-verbosity-label">{label}</span>
              <span className="lesson-verbosity-desc">{desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
