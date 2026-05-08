import { useState, useEffect } from "react";
import { listLessons } from "@dataconnect/generated";

export interface LessonListItem {
  id: string;
  title: string;
  subject: string;
  tags: string[];
  status: string;
  lessonType: string;
}

/**
 * Fetches all available lessons (lightweight — no granule data).
 * Used by lesson pickers and dropdowns.
 */
export function useLessonList() {
  const [lessons, setLessons] = useState<LessonListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listLessons()
      .then((result) => {
        setLessons(
          result.data.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            subject: l.subject,
            tags: l.tags,
            status: l.status,
            lessonType: l.lessonType,
          }))
        );
      })
      .catch((err) => {
        console.error("Failed to list lessons:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { lessons, loading };
}
