/**
 * useDashboard — loads persisted student data and computes derived metrics.
 *
 * Standalone hook (no dependency on useTutorSession). Live session data
 * is passed separately via props from App.tsx.
 */

import { useState, useEffect, useMemo } from "react";
import type { SessionRecord, LanguageSignal, Lesson } from "../core/models";
import type { StudentProfile } from "../core/context";
import { studentStore } from "../core/student-store";
import { microscopyLesson } from "../data/microscopy";

const DEFAULT_STUDENT_ID = "default-student";

// ---------------------------------------------------------------------------
// Derived types
// ---------------------------------------------------------------------------

export interface SessionSummary extends SessionRecord {
  durationMinutes: number;
  conceptsTotal: number;
  scorePercent: number;
  dominantSignal: LanguageSignal | null;
}

export interface ConceptFrequency {
  conceptId: string;
  conceptDetail: string;
  granuleId: string;
  nodeTitle: string;
  sessionsEarned: number;
  sessionsAttempted: number;
  earnRate: number;
}

export interface StrengthWeaknessReport {
  strengths: ConceptFrequency[];
  weaknesses: ConceptFrequency[];
}

export interface ConceptInfo {
  detail: string;
  granuleId: string;
  nodeTitle: string;
}

export interface DashboardData {
  profile: StudentProfile | null;
  sessionSummaries: SessionSummary[];
  isLoading: boolean;
  conceptMap: Map<string, ConceptInfo>;
  report: StrengthWeaknessReport;
  lesson: Lesson;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildConceptMap(lesson: Lesson): Map<string, ConceptInfo> {
  const map = new Map<string, ConceptInfo>();
  for (const node of lesson.nodes) {
    for (const granule of node.granules) {
      for (const concept of granule.concepts) {
        map.set(concept.id, {
          detail: concept.detail,
          granuleId: granule.id,
          nodeTitle: node.title,
        });
      }
    }
  }
  return map;
}

function getDominantSignal(counts: Record<LanguageSignal, number>): LanguageSignal | null {
  let best: LanguageSignal | null = null;
  let bestCount = 0;
  for (const [signal, count] of Object.entries(counts)) {
    if (count > bestCount) {
      bestCount = count;
      best = signal as LanguageSignal;
    }
  }
  return best;
}

function toSessionSummary(session: SessionRecord, lesson: Lesson): SessionSummary {
  const startMs = new Date(session.startedAt).getTime();
  const endMs = session.endedAt ? new Date(session.endedAt).getTime() : Date.now();
  const durationMinutes = Math.round((endMs - startMs) / 60000 * 10) / 10;

  return {
    ...session,
    durationMinutes,
    conceptsTotal: lesson.totalPoints,
    scorePercent: lesson.totalPoints > 0
      ? Math.round((session.conceptsProven.length / lesson.totalPoints) * 100)
      : 0,
    dominantSignal: getDominantSignal(session.languageSignalCounts),
  };
}

function computeStrengthWeakness(
  sessions: SessionRecord[],
  lesson: Lesson,
  conceptMap: Map<string, ConceptInfo>,
): StrengthWeaknessReport {
  if (sessions.length === 0) {
    return { strengths: [], weaknesses: [] };
  }

  // Collect all concept IDs from the lesson
  const allConceptIds: string[] = [];
  const conceptToNodeIndex = new Map<string, number>();
  for (let ni = 0; ni < lesson.nodes.length; ni++) {
    for (const granule of lesson.nodes[ni].granules) {
      for (const concept of granule.concepts) {
        allConceptIds.push(concept.id);
        conceptToNodeIndex.set(concept.id, ni);
      }
    }
  }

  const frequencies: ConceptFrequency[] = allConceptIds.map((conceptId) => {
    const info = conceptMap.get(conceptId);
    let sessionsEarned = 0;
    let sessionsAttempted = 0;
    const nodeIndex = conceptToNodeIndex.get(conceptId) ?? 0;

    for (const session of sessions) {
      // A concept was "attempted" if the session reached its node
      const granuleReached =
        session.conceptTimeline.some((e) => e.granuleId === info?.granuleId) ||
        session.lastNodeIndex > nodeIndex ||
        (session.lastNodeIndex === nodeIndex && session.endedAt !== null);

      if (granuleReached) {
        sessionsAttempted++;
        if (session.conceptsProven.includes(conceptId)) {
          sessionsEarned++;
        }
      }
    }

    return {
      conceptId,
      conceptDetail: info?.detail ?? conceptId,
      granuleId: info?.granuleId ?? "",
      nodeTitle: info?.nodeTitle ?? "",
      sessionsEarned,
      sessionsAttempted,
      earnRate: sessionsAttempted > 0 ? sessionsEarned / sessionsAttempted : 0,
    };
  });

  // Only include concepts that were attempted at least once
  const attempted = frequencies.filter((f) => f.sessionsAttempted > 0);

  return {
    strengths: attempted
      .filter((f) => f.earnRate >= 0.75)
      .sort((a, b) => b.earnRate - a.earnRate),
    weaknesses: attempted
      .filter((f) => f.earnRate < 0.5)
      .sort((a, b) => a.earnRate - b.earnRate),
  };
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useDashboard(): DashboardData {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [sessionHistory, setSessionHistory] = useState<SessionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const lesson = microscopyLesson;
  const conceptMap = useMemo(() => buildConceptMap(lesson), [lesson]);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      studentStore.loadProfile(DEFAULT_STUDENT_ID),
      studentStore.loadSessionHistory(DEFAULT_STUDENT_ID),
    ]).then(([loadedProfile, history]) => {
      setProfile(loadedProfile);
      setSessionHistory(history);
      setIsLoading(false);
    });
  }, []);

  const sessionSummaries = useMemo(
    () => sessionHistory.map((s) => toSessionSummary(s, lesson)),
    [sessionHistory, lesson],
  );

  const report = useMemo(
    () => computeStrengthWeakness(sessionHistory, lesson, conceptMap),
    [sessionHistory, lesson, conceptMap],
  );

  return {
    profile,
    sessionSummaries,
    isLoading,
    conceptMap,
    report,
    lesson,
  };
}
