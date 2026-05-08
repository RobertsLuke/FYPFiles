import { useState, useEffect } from "react";
import { getLesson } from "@dataconnect/generated";
import { mapToLesson } from "../lib/lesson-mapper";
import type { Lesson } from "../arthur/core/models";

/**
 * Fetches a lesson from Postgres via Firebase Data Connect and maps it
 * to the Lesson type Arthur and DeckPlayer expect.
 *
 * One query loads the full lesson with nodes, granules, concepts,
 * teaching components, glossary, and deck variants.
 */
export function useLesson(lessonId: string | undefined) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lessonId) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getLesson({ lessonId })
      .then((result) => {
        if (cancelled) return;
        if (!result.data.lesson) {
          setError("Lesson not found");
          setLesson(null);
        } else {
          setLesson(mapToLesson(result.data.lesson));
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load lesson:", err);
        setError(err.message ?? "Failed to load lesson");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [lessonId]);

  return { lesson, loading, error };
}
