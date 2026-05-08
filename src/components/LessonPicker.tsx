import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { AVAILABLE_LESSONS } from "../hooks/useTutorSession";
import type { LessonInfo } from "../hooks/useTutorSession";
import type { LiveSessionConfig } from "../decks/hooks/useLiveSession";

interface Props {
  onSelect: (path: string) => void;
  onJoinSession?: (config: LiveSessionConfig) => void;
}

export function LessonPicker({ onSelect, onJoinSession }: Props) {
  const [sessionCode, setSessionCode] = useState("");
  const [serverIp, setServerIp] = useState("");
  const [studentName, setStudentName] = useState("");
  const [joinError, setJoinError] = useState("");
  const [joining, setJoining] = useState(false);

  const handleScanQR = () => {
    // Use our native WKScriptMessageHandler bridge — same as AR
    window.webkit?.messageHandlers?.arBridge?.postMessage("scanQR");

    // Listen for the result
    const handleResult = async (e: Event) => {
      window.removeEventListener("ar_qrScanned", handleResult);
      window.removeEventListener("ar_qrCancelled", handleCancel);
      const { code } = (e as CustomEvent<{ code: string }>).detail;
      console.log("[QR] scanned:", code);

      // Parse URL like http://192.168.4.41:3001/join/A3X9K2
      const match = code.match(/https?:\/\/([^:/]+):?(\d+)?\/join\/(\w+)/);
      if (match) {
        const ip = match[1];
        const sessionId = match[3].toUpperCase();
        setServerIp(ip);
        setSessionCode(sessionId);

        // Auto-join
        setJoining(true);
        setJoinError("");
        try {
          const baseUrl = `http://${ip}:3001`;
          const res = await fetch(`${baseUrl}/api/session/${sessionId}`);
          if (!res.ok) throw new Error("Session not found");
          const data = await res.json();
          onJoinSession?.({
            serverUrl: data.wsUrl || `ws://${ip}:3001`,
            sessionId,
            studentName: studentName.trim() || `Student ${Math.floor(Math.random() * 100)}`,
            lessonPath: data.lessonPath,
          });
        } catch {
          setJoinError("QR scanned but could not connect. Check the session is running.");
        }
        setJoining(false);
      } else {
        setJoinError("QR code not recognised. Expected a session URL.");
      }
    };

    const handleCancel = () => {
      window.removeEventListener("ar_qrScanned", handleResult);
      window.removeEventListener("ar_qrCancelled", handleCancel);
    };

    window.addEventListener("ar_qrScanned", handleResult);
    window.addEventListener("ar_qrCancelled", handleCancel);
  };

  const handleJoinSession = async () => {
    if (!sessionCode.trim() || !serverIp.trim()) {
      setJoinError("Enter both server IP and session code");
      return;
    }
    setJoining(true);
    setJoinError("");
    try {
      const baseUrl = `http://${serverIp.trim()}:3001`;
      const res = await fetch(`${baseUrl}/api/session/${sessionCode.trim().toUpperCase()}`);
      if (!res.ok) throw new Error("Session not found");
      const data = await res.json();
      onJoinSession?.({
        serverUrl: data.wsUrl || `ws://${serverIp.trim()}:3001`,
        sessionId: sessionCode.trim().toUpperCase(),
        studentName: studentName.trim() || `Student ${Math.floor(Math.random() * 100)}`,
        lessonPath: data.lessonPath,
      });
    } catch {
      setJoinError("Could not find that session. Check the IP and code.");
    }
    setJoining(false);
  };

  // Group lessons by subject
  const subjects = new Map<string, LessonInfo[]>();
  for (const lesson of AVAILABLE_LESSONS) {
    const group = subjects.get(lesson.subject) ?? [];
    group.push(lesson);
    subjects.set(lesson.subject, group);
  }

  // Sort each group by order
  for (const group of subjects.values()) {
    group.sort((a, b) => a.order - b.order);
  }

  return (
    <div className="lesson-picker">
      <h2>Lessons</h2>
      {/* AR scanning now lives on the Scan tab in the bottom nav. */}
      {!Capacitor.isNativePlatform() && null}
      <div className="join-session-section" style={{
        background: "var(--bg-tertiary)",
        borderRadius: "var(--radius)",
        padding: "16px",
        marginBottom: "16px",
      }}>
        <h3 style={{ fontSize: "0.95rem", marginBottom: "10px" }}>Join Live Session</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {Capacitor.isNativePlatform() && (
            <button
              onClick={handleScanQR}
              style={{
                padding: "12px",
                background: "#2ecc71",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius)",
                fontWeight: 700,
                fontSize: "0.95rem",
                cursor: "pointer",
              }}
            >
              Scan QR Code
            </button>
          )}
          <input
            type="text"
            placeholder="Your name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            style={{
              padding: "8px 12px",
              background: "var(--bg-secondary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              fontSize: "16px",
            }}
          />
          <input
            type="text"
            placeholder="Server IP (e.g. 192.168.1.42)"
            value={serverIp}
            onChange={(e) => setServerIp(e.target.value)}
            style={{
              padding: "8px 12px",
              background: "var(--bg-secondary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              fontSize: "16px",
            }}
          />
          <input
            type="text"
            placeholder="Session code (e.g. A3X9K2)"
            value={sessionCode}
            onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
            maxLength={6}
            style={{
              padding: "8px 12px",
              background: "var(--bg-secondary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              fontSize: "16px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          />
          <button
            onClick={handleJoinSession}
            disabled={joining}
            style={{
              padding: "10px",
              background: "var(--accent)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius)",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            {joining ? "Joining..." : "Join Session"}
          </button>
          {joinError && (
            <p style={{ color: "var(--error)", fontSize: "0.8rem" }}>{joinError}</p>
          )}
        </div>
      </div>

      {[...subjects.entries()].map(([subject, lessons]) => (
        <div key={subject} className="lesson-subject-group">
          <h3 className="lesson-subject-title">{subject}</h3>
          <div className="lesson-picker-grid">
            {lessons.map((l, idx) => (
              <button
                key={l.id}
                className="lesson-picker-card"
                onClick={() => onSelect(l.path)}
              >
                <span className="lesson-picker-order">{idx + 1}</span>
                <span className="lesson-picker-title">{l.title}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
