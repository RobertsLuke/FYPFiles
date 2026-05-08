import { useState, useRef, useEffect, useCallback } from "react";
import { auth } from "../../../lib/firebase";

export interface LiveSessionConfig {
  serverUrl: string;   // e.g. "ws://192.168.1.42:3001"
  sessionId: string;   // e.g. "A3X9K2"
  studentName: string;
  lessonPath: string;  // e.g. "/data/python-basics.yaml"
}

interface LiveSessionState {
  unlockedUpTo: number;
  connected: boolean;
  ended: boolean;
}

export function useLiveSession(config: LiveSessionConfig | undefined) {
  const [state, setState] = useState<LiveSessionState>({
    unlockedUpTo: 0,
    connected: false,
    ended: false,
  });
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!config) return;

    const ws = new WebSocket(config.serverUrl);
    wsRef.current = ws;

    ws.onopen = async () => {
      setState((s) => ({ ...s, connected: true }));
      const token = await auth.currentUser?.getIdToken();
      ws.send(JSON.stringify({
        type: "join",
        sessionId: config.sessionId,
        studentName: config.studentName,
        token,
      }));
    };

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      switch (msg.type) {
        case "session-state":
          setState((s) => ({ ...s, unlockedUpTo: msg.unlockedUpTo }));
          break;
        case "session-ended":
          setState((s) => ({ ...s, ended: true }));
          break;
        case "error":
          console.error("[LiveSession] Server error:", msg.message);
          break;
      }
    };

    ws.onclose = () => {
      setState((s) => ({ ...s, connected: false }));
      wsRef.current = null;
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [config?.serverUrl, config?.sessionId, config?.studentName]);

  const reportProgress = useCallback((currentCard: number) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "progress", currentCard }));
    }
  }, []);

  if (!config) {
    return { unlockedUpTo: Infinity, connected: false, ended: false, reportProgress, isLive: false as const };
  }

  return { ...state, reportProgress, isLive: true as const };
}
