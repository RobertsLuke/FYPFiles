import { useState } from "react";
import { Icon } from "../../components/ui/Icon";
import type { Theme } from "../../hooks/useTheme";
import "./Profile.css";

const NOTIFICATION_PREFS_KEY = "kasm-notifications";

interface NotifPrefs {
  daily: boolean;
  newContent: boolean;
  streak: boolean;
  reduceMotion: boolean;
}

function loadPrefs(): NotifPrefs {
  try {
    const raw = localStorage.getItem(NOTIFICATION_PREFS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { daily: true, newContent: true, streak: true, reduceMotion: false };
}

interface ProfileProps {
  userName: string;
  email: string;
  institution: string;
  theme: Theme;
  onSetTheme: (t: Theme) => void;
}

export function Profile({ userName, email, institution, theme, onSetTheme }: ProfileProps) {
  const [prefs, setPrefs] = useState<NotifPrefs>(loadPrefs);

  const toggle = (key: keyof NotifPrefs) => {
    setPrefs((p) => {
      const next = { ...p, [key]: !p[key] };
      localStorage.setItem(NOTIFICATION_PREFS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const initials = userName.charAt(0).toUpperCase();
  const appVersion = "1.0.0";

  return (
    <div className="pf">
      <div className="pf-header">
        <div className="pf-avatar">{initials}</div>
        <div className="pf-name">{userName}</div>
        <div className="pf-email">{email}</div>
        <div className="pf-chips">
          <span className="pf-chip"><Icon name="building.2" size={12} />{institution}</span>
          <span className="pf-chip">Secondary</span>
        </div>
      </div>

      <div className="pf-stats">
        <div><div className="v">12</div><div className="l">Day streak</div></div>
        <div><div className="v">82</div><div className="l">Cards mastered</div></div>
        <div><div className="v">3</div><div className="l">Courses</div></div>
      </div>

      <Sec title="Appearance">
        <Row label="Theme" sub="Switch between light and dark mode">
          <div className="pf-seg">
            <button className={theme === "light" ? "active" : ""} onClick={() => onSetTheme("light")}>Light</button>
            <button className={theme === "dark" ? "active" : ""} onClick={() => onSetTheme("dark")}>Dark</button>
          </div>
        </Row>
        <Row label="Reduce motion" sub="Tone down non-essential animations">
          <Toggle on={prefs.reduceMotion} onToggle={() => toggle("reduceMotion")} />
        </Row>
      </Sec>

      <Sec title="Notifications">
        <Row label="Daily study reminder" sub="Weekdays · 18:30">
          <Toggle on={prefs.daily} onToggle={() => toggle("daily")} />
        </Row>
        <Row label="New content in my courses" sub="Push notifications">
          <Toggle on={prefs.newContent} onToggle={() => toggle("newContent")} />
        </Row>
        <Row label="Streak save" sub="Remind me if I'm about to lose my streak">
          <Toggle on={prefs.streak} onToggle={() => toggle("streak")} />
        </Row>
      </Sec>

      <Sec title="Account">
        <LinkRow label="Edit profile" sub="Name, email, photo" />
        <LinkRow label="Linked institutions" sub={institution} />
        <LinkRow label="Change password" />
      </Sec>

      <Sec title="About">
        <LinkRow label="Help & support" />
        <LinkRow label="Privacy policy" />
        <LinkRow label="Terms of service" />
        <Row label="Version">
          <div className="pf-val">{appVersion}</div>
        </Row>
      </Sec>

      <button className="pf-sign-out">Sign out</button>
    </div>
  );
}

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <div className="pf-sec-head">{title}</div>
      <div className="pf-group">{children}</div>
    </>
  );
}

function Row({ label, sub, children }: { label: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="pf-row">
      <div className="info">
        <div className="t">{label}</div>
        {sub && <div className="s">{sub}</div>}
      </div>
      {children}
    </div>
  );
}

function LinkRow({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="pf-row link">
      <div className="info">
        <div className="t">{label}</div>
        {sub && <div className="s">{sub}</div>}
      </div>
      <Icon name="chevron.right" size={14} color="var(--fg-muted)" />
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button className={`pf-toggle${on ? " on" : ""}`} onClick={onToggle} aria-pressed={on}>
      <span />
    </button>
  );
}
