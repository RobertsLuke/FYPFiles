/**
 * StudentStore — persistence abstraction for student data.
 *
 * Defines a storage interface that can be backed by localStorage (now),
 * IndexedDB, or a remote API/database (later). The interface is the
 * contract; swap the implementation without touching consumers.
 *
 * What we persist:
 *   1. StudentProfile — survives across sessions (preferences, mastery)
 *   2. SessionRecord[] — history of completed sessions (for dashboards)
 *   3. In-progress snapshot — for session resuming (future)
 */

import type { SessionRecord } from "./models";
import type { StudentProfile } from "./context";

// ---------------------------------------------------------------------------
// Store interface — the contract for any persistence backend
// ---------------------------------------------------------------------------

export interface StudentStore {
  // --- Student profile ---
  loadProfile(studentId: string): Promise<StudentProfile | null>;
  saveProfile(studentId: string, profile: StudentProfile): Promise<void>;

  // --- Session history ---
  loadSessionHistory(studentId: string): Promise<SessionRecord[]>;
  saveSession(studentId: string, session: SessionRecord): Promise<void>;

  // --- In-progress session (for resuming) ---
  loadInProgressSession(studentId: string): Promise<SessionRecord | null>;
  saveInProgressSession(
    studentId: string,
    session: SessionRecord,
  ): Promise<void>;
  clearInProgressSession(studentId: string): Promise<void>;
}

// ---------------------------------------------------------------------------
// localStorage implementation — temporary, swap for DB later
// ---------------------------------------------------------------------------

const PROFILE_PREFIX = "arthur:profile:";
const SESSIONS_PREFIX = "arthur:sessions:";
const IN_PROGRESS_PREFIX = "arthur:inprogress:";

export class LocalStorageStudentStore implements StudentStore {
  async loadProfile(studentId: string): Promise<StudentProfile | null> {
    const raw = localStorage.getItem(`${PROFILE_PREFIX}${studentId}`);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as StudentProfile;
    } catch {
      return null;
    }
  }

  async saveProfile(
    studentId: string,
    profile: StudentProfile,
  ): Promise<void> {
    localStorage.setItem(
      `${PROFILE_PREFIX}${studentId}`,
      JSON.stringify(profile),
    );
  }

  async loadSessionHistory(studentId: string): Promise<SessionRecord[]> {
    const raw = localStorage.getItem(`${SESSIONS_PREFIX}${studentId}`);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as SessionRecord[];
    } catch {
      return [];
    }
  }

  async saveSession(
    studentId: string,
    session: SessionRecord,
  ): Promise<void> {
    const history = await this.loadSessionHistory(studentId);
    history.push(session);
    localStorage.setItem(
      `${SESSIONS_PREFIX}${studentId}`,
      JSON.stringify(history),
    );
  }

  async loadInProgressSession(
    studentId: string,
  ): Promise<SessionRecord | null> {
    const raw = localStorage.getItem(`${IN_PROGRESS_PREFIX}${studentId}`);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SessionRecord;
    } catch {
      return null;
    }
  }

  async saveInProgressSession(
    studentId: string,
    session: SessionRecord,
  ): Promise<void> {
    localStorage.setItem(
      `${IN_PROGRESS_PREFIX}${studentId}`,
      JSON.stringify(session),
    );
  }

  async clearInProgressSession(studentId: string): Promise<void> {
    localStorage.removeItem(`${IN_PROGRESS_PREFIX}${studentId}`);
  }
}

// ---------------------------------------------------------------------------
// Default store instance — consumers import this
// ---------------------------------------------------------------------------

import { PostgresStudentStore } from "./postgres-student-store";

export const studentStore: StudentStore = new PostgresStudentStore();
