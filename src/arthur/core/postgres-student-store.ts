/**
 * PostgresStudentStore — Firestore Data Connect implementation of StudentStore.
 *
 * Replaces LocalStorageStudentStore. All student learning data persists in
 * PostgreSQL via Firebase Data Connect generated SDK.
 */

import type { StudentStore } from "./student-store";
import type { StudentProfile } from "./context";
import type { SessionRecord } from "./models";
import {
  getStudentProfile,
  getSessionHistory,
  getInProgressSession,
  upsertStudentProfile,
  saveLearningSession,
  saveSessionConceptEvent,
  clearInProgressSession,
} from "@dataconnect/generated";
import { v4 as uuidv4 } from "uuid";

export class PostgresStudentStore implements StudentStore {
  // Cache the Postgres profile ID (UUID) so we don't query it every time
  private profileIdCache = new Map<string, string>();

  private async getOrCreateProfileId(uid: string): Promise<string> {
    const cached = this.profileIdCache.get(uid);
    if (cached) return cached;

    const result = await getStudentProfile({ uid });
    const profiles = result.data.studentProfiles;
    if (profiles.length > 0) {
      const id = profiles[0].id;
      this.profileIdCache.set(uid, id);
      return id;
    }

    // Create new profile
    const newId = uuidv4();
    await upsertStudentProfile({
      id: newId,
      uid,
      sessionCount: 0,
      chunkingPreference: null,
      analogyPreferences: [],
    });
    this.profileIdCache.set(uid, newId);
    return newId;
  }

  async loadProfile(studentId: string): Promise<StudentProfile | null> {
    try {
      const result = await getStudentProfile({ uid: studentId });
      const profiles = result.data.studentProfiles;
      if (profiles.length === 0) return null;

      const p = profiles[0];
      this.profileIdCache.set(studentId, p.id);

      return {
        analogyPreferences: p.analogyPreferences ?? [],
        chunkingPreference: p.chunkingPreference ?? null,
        sessionCount: p.sessionCount,
        overallMastery: {}, // Will be populated from ConceptMastery in future
      };
    } catch (err) {
      console.error("Failed to load profile from Postgres:", err);
      return null;
    }
  }

  async saveProfile(studentId: string, profile: StudentProfile): Promise<void> {
    try {
      const profileId = await this.getOrCreateProfileId(studentId);
      await upsertStudentProfile({
        id: profileId,
        uid: studentId,
        sessionCount: profile.sessionCount,
        chunkingPreference: profile.chunkingPreference ?? null,
        analogyPreferences: profile.analogyPreferences,
      });
    } catch (err) {
      console.error("Failed to save profile to Postgres:", err);
    }
  }

  async loadSessionHistory(studentId: string): Promise<SessionRecord[]> {
    try {
      const result = await getSessionHistory({ uid: studentId });
      const profiles = result.data.studentProfiles;
      if (profiles.length === 0) return [];

      return profiles[0].allSessions.map((s) => ({
        sessionId: s.id,
        lessonId: s.lesson.id,
        startedAt: s.startedAt,
        endedAt: s.endedAt ?? null,
        conceptsProven: s.allEvents.map((e) => e.conceptKey),
        conceptTimeline: s.allEvents.map((e) => ({
          conceptId: e.conceptKey,
          granuleId: e.granuleId,
          earnedAt: e.earnedAt,
          attemptNumber: e.attemptNumber,
        })),
        totalAttempts: s.totalAttempts,
        totalResponseTimeMs: s.totalResponseTimeMs,
        averageResponseTimeMs: s.averageResponseTimeMs,
        lastNodeIndex: s.lastNodeIndex,
        lastGranuleIndex: s.lastGranuleIndex,
        lastState: s.lastState as any,
        languageSignalCounts: JSON.parse(s.languageSignalCounts),
      }));
    } catch (err) {
      console.error("Failed to load session history from Postgres:", err);
      return [];
    }
  }

  async saveSession(studentId: string, session: SessionRecord): Promise<void> {
    try {
      const profileId = await this.getOrCreateProfileId(studentId);

      await saveLearningSession({
        id: session.sessionId,
        studentId: profileId,
        lessonId: session.lessonId,
        startedAt: session.startedAt,
        endedAt: session.endedAt ?? null,
        totalAttempts: session.totalAttempts,
        totalResponseTimeMs: session.totalResponseTimeMs,
        averageResponseTimeMs: session.averageResponseTimeMs,
        lastNodeIndex: session.lastNodeIndex,
        lastGranuleIndex: session.lastGranuleIndex,
        lastState: session.lastState,
        isInProgress: false,
        languageSignalCounts: JSON.stringify(session.languageSignalCounts),
      });

      // Save concept events
      for (const event of session.conceptTimeline) {
        await saveSessionConceptEvent({
          sessionId: session.sessionId,
          conceptKey: event.conceptId,
          granuleId: event.granuleId,
          earnedAt: event.earnedAt,
          attemptNumber: event.attemptNumber,
        });
      }
    } catch (err) {
      console.error("Failed to save session to Postgres:", err);
    }
  }

  async loadInProgressSession(studentId: string): Promise<SessionRecord | null> {
    try {
      const result = await getInProgressSession({ uid: studentId });
      const profiles = result.data.studentProfiles;
      if (profiles.length === 0) return null;

      const sessions = profiles[0].inProgressSessions;
      if (sessions.length === 0) return null;

      const s = sessions[0];
      return {
        sessionId: s.id,
        lessonId: s.lesson.id,
        startedAt: s.startedAt,
        endedAt: null,
        conceptsProven: s.inProgressEvents.map((e) => e.conceptKey),
        conceptTimeline: s.inProgressEvents.map((e) => ({
          conceptId: e.conceptKey,
          granuleId: e.granuleId,
          earnedAt: e.earnedAt,
          attemptNumber: e.attemptNumber,
        })),
        totalAttempts: s.totalAttempts,
        totalResponseTimeMs: s.totalResponseTimeMs,
        averageResponseTimeMs: s.averageResponseTimeMs,
        lastNodeIndex: s.lastNodeIndex,
        lastGranuleIndex: s.lastGranuleIndex,
        lastState: s.lastState as any,
        languageSignalCounts: JSON.parse(s.languageSignalCounts),
      };
    } catch (err) {
      console.error("Failed to load in-progress session from Postgres:", err);
      return null;
    }
  }

  async saveInProgressSession(studentId: string, session: SessionRecord): Promise<void> {
    try {
      const profileId = await this.getOrCreateProfileId(studentId);

      await saveLearningSession({
        id: session.sessionId,
        studentId: profileId,
        lessonId: session.lessonId,
        startedAt: session.startedAt,
        endedAt: null,
        totalAttempts: session.totalAttempts,
        totalResponseTimeMs: session.totalResponseTimeMs,
        averageResponseTimeMs: session.averageResponseTimeMs,
        lastNodeIndex: session.lastNodeIndex,
        lastGranuleIndex: session.lastGranuleIndex,
        lastState: session.lastState,
        isInProgress: true,
        languageSignalCounts: JSON.stringify(session.languageSignalCounts),
      });
    } catch (err) {
      console.error("Failed to save in-progress session to Postgres:", err);
    }
  }

  async clearInProgressSession(studentId: string): Promise<void> {
    try {
      const result = await getInProgressSession({ uid: studentId });
      const profiles = result.data.studentProfiles;
      if (profiles.length === 0) return;

      const sessions = profiles[0].inProgressSessions;
      if (sessions.length === 0) return;

      await clearInProgressSession({ sessionId: sessions[0].id });
    } catch (err) {
      console.error("Failed to clear in-progress session from Postgres:", err);
    }
  }
}

/**
 * One-time migration: pull existing data from localStorage and write to Postgres.
 * Called on first load when a user has localStorage data but no Postgres profile.
 */
export async function migrateFromLocalStorage(uid: string, store: PostgresStudentStore): Promise<void> {
  const PROFILE_KEY = "arthur:profile:default-student";
  const SESSIONS_KEY = "arthur:sessions:default-student";

  const rawProfile = localStorage.getItem(PROFILE_KEY);
  if (!rawProfile) return; // Nothing to migrate

  console.log("[Migration] Found localStorage data, migrating to Postgres...");

  try {
    // Migrate profile
    const profile = JSON.parse(rawProfile) as StudentProfile;
    await store.saveProfile(uid, profile);

    // Migrate session history
    const rawSessions = localStorage.getItem(SESSIONS_KEY);
    if (rawSessions) {
      const sessions = JSON.parse(rawSessions) as SessionRecord[];
      for (const session of sessions) {
        await store.saveSession(uid, session);
      }
      console.log(`[Migration] Migrated ${sessions.length} sessions`);
    }

    // Clear localStorage
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(SESSIONS_KEY);
    localStorage.removeItem("arthur:inprogress:default-student");
    console.log("[Migration] Complete — localStorage cleared");
  } catch (err) {
    console.error("[Migration] Failed:", err);
  }
}
