import { useState, useRef, useCallback, useEffect } from "react";
import { auth } from "../../../lib/firebase";

// In dev: ws://localhost:3001. In prod: wss://kasm-server-xxx.run.app
const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:3001";

export interface CardSummary {
  id: string;
  type: string;
  question: string;
}

export interface StudentState {
  name: string;
  currentCard: number;
}

interface SessionState {
  sessionId: string | null;
  unlockedUpTo: number;
  students: StudentState[];
  connected: boolean;
}

export function useSession() {
  const [state, setState] = useState<SessionState>({
    sessionId: null,
    unlockedUpTo: 0,
    students: [],
    connected: false,
  });
  const wsRef = useRef<WebSocket | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current) return;
    console.log("[useSession] Connecting to", WS_URL);
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[useSession] Connected");
      setState((s) => ({ ...s, connected: true }));
    };
    ws.onclose = (e) => {
      console.log("[useSession] Closed:", e.code, e.reason);
      wsRef.current = null;
      setState((s) => ({ ...s, connected: false }));
    };
    ws.onerror = (e) => {
      console.error("[useSession] Error:", e);
    };

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      switch (msg.type) {
        case "session-created":
          setState((s) => ({ ...s, sessionId: msg.sessionId }));
          break;
        case "state-updated":
          setState((s) => ({ ...s, unlockedUpTo: msg.unlockedUpTo }));
          break;
        case "student-joined":
          setState((s) => ({
            ...s,
            students: s.students.some((st) => st.name === msg.studentName)
              ? s.students
              : [...s.students, { name: msg.studentName, currentCard: 0 }],
          }));
          break;
        case "student-left":
          setState((s) => ({
            ...s,
            students: s.students.filter((st) => st.name !== msg.studentName),
          }));
          break;
        case "student-progress":
          setState((s) => ({
            ...s,
            students: s.students.map((st) =>
              st.name === msg.studentName ? { ...st, currentCard: msg.currentCard } : st
            ),
          }));
          break;
      }
    };
  }, []);

  const send = useCallback((msg: object) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(msg));
    }
  }, []);

  const createSession = useCallback(
    async (lessonId: string, lessonTitle: string, cards: CardSummary[]) => {
      const token = await auth.currentUser?.getIdToken();
      connect();
      const trySend = () => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
          send({ type: "create-session", lessonId, lessonTitle, cards, token });
        } else {
          setTimeout(trySend, 100);
        }
      };
      trySend();
    },
    [connect, send]
  );

  const unlockNext = useCallback(() => send({ type: "unlock-next" }), [send]);

  const unlockUpTo = useCallback(
    (index: number) => send({ type: "unlock-up-to", index }),
    [send]
  );

  const endSession = useCallback(() => {
    send({ type: "end-session" });
    setState({
      sessionId: null,
      unlockedUpTo: 0,
      students: [],
      connected: false,
    });
    wsRef.current?.close();
    wsRef.current = null;
  }, [send]);

  // Open the connection up front so the connection dot reflects reality.
  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, [connect]);

  return { ...state, createSession, unlockNext, unlockUpTo, endSession };
}
