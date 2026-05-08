import express from "express";
import http from "http";
import { WebSocketServer, WebSocket } from "ws";
import { verifyToken } from "./firebase-admin.js";
import {
  createLiveSession,
  addLiveSessionStudent,
  recordLiveResponse,
  endLiveSession as endLiveSessionMutation,
} from "@dataconnect/admin-generated";

// ── Session state ────────────────────────────────────────────────────────────

interface CardSummary {
  id: string;
  type: string;
  question: string;
}

interface StudentInfo {
  name: string;
  uid: string | null;
  currentCard: number;
  ws: WebSocket;
  pgId: string | null;
}

interface Session {
  id: string;
  teacherUid: string;
  lessonId: string;
  lessonTitle: string;
  cards: CardSummary[];
  unlockedUpTo: number;
  students: Map<string, StudentInfo>;
  teacherWs: WebSocket | null;
  pgId: string | null;
}

let session: Session | null = null;

function generateId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "";
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

// ── Express + WebSocket server ───────────────────────────────────────────────

const app = express();
app.use(express.json());

// CORS
app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

// ── Teacher invite code endpoint ────────────────────────────────────────────

import admin from "firebase-admin";

app.post("/api/claim-teacher-role", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing auth token" });
  }

  const decoded = await verifyToken(authHeader.slice(7));
  if (!decoded) {
    return res.status(401).json({ error: "Invalid auth token" });
  }

  const { inviteCode } = req.body;
  if (!inviteCode || typeof inviteCode !== "string") {
    return res.status(400).json({ error: "Missing invite code" });
  }

  const db = admin.firestore();
  const codeRef = db.collection("teacherInvites").doc(inviteCode.trim().toUpperCase());
  const codeSnap = await codeRef.get();

  if (!codeSnap.exists) {
    return res.status(404).json({ error: "Invalid invite code" });
  }

  const existingClaims = decoded as any;
  const currentRoles = existingClaims.roles || { student: true, teacher: false, admin: false };
  const newRoles = { ...currentRoles, teacher: true };

  await admin.auth().setCustomUserClaims(decoded.uid, { roles: newRoles });

  const userRef = db.collection("users").doc(decoded.uid);
  await userRef.set({ roles: newRoles }, { merge: true });

  await codeRef.delete();

  console.log(`[Server] Teacher role granted to ${decoded.email} via invite code`);
  res.json({ success: true, roles: newRoles });
});

// REST: get session info (used by student app to bootstrap)
app.get("/api/session/:id", (req, res) => {
  if (!session || session.id !== req.params.id.toUpperCase()) {
    return res.status(404).json({ error: "Session not found" });
  }
  res.json({
    lessonId: session.lessonId,
    lessonTitle: session.lessonTitle,
    unlockedUpTo: session.unlockedUpTo,
    totalCards: session.cards.length,
  });
});

// Health check for Cloud Run
app.get("/", (_req, res) => {
  res.json({ status: "ok", session: session ? session.id : null });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// ── WebSocket heartbeat (prevents Cloud Run idle disconnect) ────────────────
setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) ws.ping();
  });
}, 30_000);

function broadcastToStudents(msg: object) {
  if (!session) return;
  const payload = JSON.stringify(msg);
  for (const s of session.students.values()) {
    if (s.ws.readyState === WebSocket.OPEN) s.ws.send(payload);
  }
}

function sendToTeacher(msg: object) {
  if (!session?.teacherWs || session.teacherWs.readyState !== WebSocket.OPEN) return;
  session.teacherWs.send(JSON.stringify(msg));
}

wss.on("connection", (ws) => {
  let connUid: string | null = null;

  ws.on("message", async (raw) => {
    let msg: any;
    try { msg = JSON.parse(raw.toString()); } catch { return; }

    switch (msg.type) {
      // ── Teacher messages ──
      case "create-session": {
        const decoded = await verifyToken(msg.token);
        if (!decoded) {
          ws.send(JSON.stringify({ type: "error", message: "Authentication required" }));
          break;
        }
        connUid = decoded.uid;

        const id = generateId();
        session = {
          id,
          teacherUid: decoded.uid,
          lessonId: msg.lessonId,
          lessonTitle: msg.lessonTitle,
          cards: msg.cards || [],
          unlockedUpTo: 0,
          students: new Map(),
          teacherWs: ws,
          pgId: null,
        };
        ws.send(JSON.stringify({
          type: "session-created",
          sessionId: id,
        }));
        console.log(`[Server] Session ${id} created by ${decoded.email} for "${msg.lessonTitle}"`);

        // Write to Postgres (non-blocking)
        createLiveSession({
          teacherUid: decoded.uid,
          lessonId: msg.lessonId,
          sessionCode: id,
          cardCount: (msg.cards || []).length,
        }).then((result) => {
          if (session && session.id === id) {
            session.pgId = result.data.liveSession_insert.id;
            console.log(`[Server] LiveSession written to Postgres: ${session.pgId}`);
          }
        }).catch((err) => console.error("[Server] Failed to write LiveSession to Postgres:", err));

        break;
      }

      case "unlock-next": {
        if (!session || session.teacherUid !== connUid) break;
        if (session.unlockedUpTo < session.cards.length - 1) {
          session.unlockedUpTo++;
          broadcastToStudents({ type: "session-state", unlockedUpTo: session.unlockedUpTo });
          sendToTeacher({ type: "state-updated", unlockedUpTo: session.unlockedUpTo });
          console.log(`[Server] Unlocked up to ${session.unlockedUpTo}`);
        }
        break;
      }

      case "unlock-up-to": {
        if (!session || session.teacherUid !== connUid) break;
        const idx = Math.min(Math.max(0, msg.index), session.cards.length - 1);
        session.unlockedUpTo = idx;
        broadcastToStudents({ type: "session-state", unlockedUpTo: session.unlockedUpTo });
        sendToTeacher({ type: "state-updated", unlockedUpTo: session.unlockedUpTo });
        console.log(`[Server] Unlocked up to ${session.unlockedUpTo}`);
        break;
      }

      case "end-session": {
        if (!session || session.teacherUid !== connUid) break;
        broadcastToStudents({ type: "session-ended" });
        console.log(`[Server] Session ${session.id} ended`);

        if (session.pgId) {
          endLiveSessionMutation({
            sessionId: session.pgId,
            endedAt: new Date().toISOString(),
          }).catch((err) => console.error("[Server] Failed to end LiveSession in Postgres:", err));
        }

        session = null;
        break;
      }

      // ── Student messages ──
      case "join": {
        if (!session || session.id !== msg.sessionId?.toUpperCase()) {
          ws.send(JSON.stringify({ type: "error", message: "Session not found" }));
          break;
        }
        let name = msg.studentName || `Student ${session.students.size + 1}`;
        let studentUid: string | null = null;
        if (msg.token) {
          const decoded = await verifyToken(msg.token);
          if (decoded) {
            name = decoded.name || decoded.email || name;
            studentUid = decoded.uid;
            connUid = decoded.uid;
          }
        }
        session.students.set(name, { name, uid: studentUid, currentCard: 0, ws, pgId: null });
        ws.send(JSON.stringify({ type: "session-state", unlockedUpTo: session.unlockedUpTo }));
        sendToTeacher({ type: "student-joined", studentName: name, count: session.students.size });
        console.log(`[Server] ${name} joined (${session.students.size} students)`);

        if (session.pgId) {
          const pgSessionId = session.pgId;
          addLiveSessionStudent({
            sessionId: pgSessionId,
            studentUid,
            studentName: name,
          }).then((result) => {
            const student = session?.students.get(name);
            if (student) {
              student.pgId = result.data.liveSessionStudent_insert.id;
            }
          }).catch((err) => console.error("[Server] Failed to write LiveSessionStudent:", err));
        }

        break;
      }

      case "progress": {
        if (!session) break;
        for (const s of session.students.values()) {
          if (s.ws === ws) {
            s.currentCard = msg.currentCard ?? 0;
            sendToTeacher({ type: "student-progress", studentName: s.name, currentCard: s.currentCard });

            if (session.pgId && s.pgId) {
              recordLiveResponse({
                sessionId: session.pgId,
                studentId: s.pgId,
                cardIndex: s.currentCard,
                granuleId: msg.granuleId ?? null,
                conceptKeys: msg.conceptKeys ?? null,
                responseType: msg.responseType ?? null,
                rating: msg.rating ?? null,
                responseTimeMs: msg.responseTimeMs ?? null,
              }).catch((err) => console.error("[Server] Failed to write LiveSessionResponse:", err));
            }

            break;
          }
        }
        break;
      }
    }
  });

  ws.on("close", () => {
    if (!session) return;
    for (const [name, s] of session.students) {
      if (s.ws === ws) {
        session.students.delete(name);
        sendToTeacher({ type: "student-left", studentName: name, count: session.students.size });
        console.log(`[Server] ${name} disconnected`);
        break;
      }
    }
    if (session.teacherWs === ws) {
      console.log("[Server] Teacher disconnected");
      session.teacherWs = null;
    }
  });
});

// ── Start ────────────────────────────────────────────────────────────────────

const PORT = parseInt(process.env.PORT || "3001");

server.listen(PORT, "0.0.0.0", () => {
  console.log(`[Server] HTTP+WS on http://0.0.0.0:${PORT}`);
});
