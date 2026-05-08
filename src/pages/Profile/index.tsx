import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Icon } from "../../components/ui/Icon";
import "./styles.css";

type Appearance = "light" | "dark" | "auto";

interface Props {
  appearance: Appearance;
  onAppearanceChange: (a: Appearance) => void;
}

export function Profile({ appearance, onAppearanceChange }: Props) {
  const { profile, roles, toggleRole, logout } = useAuth();

  const [notif, setNotif] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kasm-notif") || "null") || { daily: true, content: true, streak: true }; }
    catch { return { daily: true, content: true, streak: true }; }
  });
  useEffect(() => { localStorage.setItem("kasm-notif", JSON.stringify(notif)); }, [notif]);

  return (
    <div className="kw-profile">
      <section className="kw-profile-header">
        <div className="kw-profile-avatar">{profile?.avatarInitial ?? "?"}</div>
        <div className="kw-profile-identity">
          <h1>{profile?.name ?? "User"}</h1>
          <div className="email">{profile?.email ?? ""}</div>
          <div className="kw-profile-chips">
            <span className="kw-profile-chip">University of Example</span>
            <span className="kw-profile-chip">BSc Computer Science</span>
          </div>
        </div>
      </section>

      <section className="kw-profile-stats">
        <div className="kw-profile-stat"><span className="v">12</span><span className="l">Day streak</span></div>
        <div className="kw-profile-stat"><span className="v">148</span><span className="l">Mastered</span></div>
        <div className="kw-profile-stat"><span className="v">6</span><span className="l">Courses</span></div>
      </section>

      <section className="kw-profile-section">
        <h2>Roles</h2>
        <label className={`kw-profile-check${roles.student ? " checked" : ""}`}>
          <input type="checkbox" checked={roles.student} onChange={() => toggleRole("student")} />
          <span className="kw-profile-box">{roles.student && <Icon name="chevron.right" size={14} />}</span>
          <span className="txt">Student<span className="sub">Take courses, sit live sessions, track progress.</span></span>
        </label>
        <label className={`kw-profile-check${roles.teacher ? " checked" : ""}`}>
          <input type="checkbox" checked={roles.teacher} onChange={() => toggleRole("teacher")} />
          <span className="kw-profile-box">{roles.teacher && <Icon name="chevron.right" size={14} />}</span>
          <span className="txt">Teacher<span className="sub">Run classes and live sessions. Unticking hides the Teach tab.</span></span>
        </label>
        <label className={`kw-profile-check${roles.admin ? " checked" : ""}`}>
          <input type="checkbox" checked={roles.admin} onChange={() => toggleRole("admin")} />
          <span className="kw-profile-box">{roles.admin && <Icon name="chevron.right" size={14} />}</span>
          <span className="txt">Institution admin<span className="sub">Manage your institution's KASM presence.</span></span>
        </label>
      </section>

      <section className="kw-profile-section">
        <h2>Appearance</h2>
        <div className="kw-profile-row" style={{ cursor: "default" }}>
          <span className="label">Theme</span>
          <div className="kw-profile-seg">
            {(["light", "dark", "auto"] as Appearance[]).map((m) => (
              <button key={m} className={appearance === m ? "active" : ""} onClick={() => onAppearanceChange(m)}>
                {m[0].toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="kw-profile-section">
        <h2>Notifications</h2>
        {[
          { k: "daily", label: "Daily reminder" },
          { k: "content", label: "New content" },
          { k: "streak", label: "Streak save" },
        ].map(({ k, label }) => (
          <div key={k} className="kw-profile-row" style={{ cursor: "default" }}>
            <span className="label">{label}</span>
            <button
              className={`kw-profile-toggle${notif[k] ? " on" : ""}`}
              onClick={() => setNotif({ ...notif, [k]: !notif[k] })}
              aria-label={label}
            />
          </div>
        ))}
      </section>

      <section className="kw-profile-section">
        <h2>Account</h2>
        <button className="kw-profile-row"><span className="label">Edit profile</span><Icon name="chevron.right" size={16} className="chev" /></button>
        <button className="kw-profile-row"><span className="label">Linked institutions</span><span className="value">1</span><Icon name="chevron.right" size={16} className="chev" /></button>
        <button className="kw-profile-row"><span className="label">Change password</span><Icon name="chevron.right" size={16} className="chev" /></button>
      </section>

      <section className="kw-profile-section">
        <h2>About</h2>
        <button className="kw-profile-row"><span className="label">Help</span><Icon name="chevron.right" size={16} className="chev" /></button>
        <button className="kw-profile-row"><span className="label">Privacy</span><Icon name="chevron.right" size={16} className="chev" /></button>
        <button className="kw-profile-row"><span className="label">Terms</span><Icon name="chevron.right" size={16} className="chev" /></button>
        <div className="kw-profile-row" style={{ cursor: "default" }}><span className="label">Version</span><span className="value">1.0.0</span></div>
      </section>

      <button className="kw-profile-signout" onClick={logout}>Sign out</button>
    </div>
  );
}
