import { useState, useEffect } from "react";
import { listCourses, listCoursesBySubject, getEnrollments } from "@dataconnect/generated";
import { useAuth } from "../contexts/AuthContext";

export interface CourseItem {
  id: string;
  title: string;
  subject: string;
  level: string;
  yearGroup: string | null;
  curriculum: string | null;
  color: string;
  icon: string;
  teacher: string;
  lessons: { order: number; displayName: string | null; lessonId: string; lessonTitle: string }[];
}

/**
 * Fetch all courses from Postgres, optionally filtered by subject.
 */
export function useGlobalCourses(filters?: { subject?: string }) {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const promise = filters?.subject
      ? listCoursesBySubject({ subject: filters.subject })
      : listCourses();

    promise
      .then((result) => {
        const raw = "courses" in result.data ? result.data.courses : [];
        setCourses(
          raw.map((c: any) => ({
            id: c.id,
            title: c.title,
            subject: c.subject,
            level: c.level,
            yearGroup: c.yearGroup ?? null,
            curriculum: c.curriculum ?? null,
            color: c.color,
            icon: c.icon,
            teacher: c.teacher,
            lessons: (c.lessons ?? c.filteredLessons ?? []).map((cl: any) => ({
              order: cl.order,
              displayName: cl.displayName ?? null,
              lessonId: cl.lesson.id,
              lessonTitle: cl.lesson.title,
            })),
          }))
        );
      })
      .catch((err) => {
        console.error("Failed to load courses:", err);
      })
      .finally(() => setLoading(false));
  }, [filters?.subject]);

  return { courses, loading };
}

export interface EnrollmentItem {
  id: string;
  courseId: string;
  courseTitle: string;
  subject: string;
  level: string;
  color: string;
  icon: string;
  teacher: string;
  pctComplete: number;
  currentLessonOrder: number;
  enrolledAt: string;
}

/**
 * Fetch the current user's enrollments.
 */
export function useMyEnrollments() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<EnrollmentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    getEnrollments({ uid: user.uid })
      .then((result) => {
        setEnrollments(
          result.data.enrollments.map((e) => ({
            id: e.id,
            courseId: e.course.id,
            courseTitle: e.course.title,
            subject: e.course.subject,
            level: e.course.level,
            color: e.course.color,
            icon: e.course.icon,
            teacher: e.course.teacher,
            pctComplete: e.pctComplete,
            currentLessonOrder: e.currentLessonOrder,
            enrolledAt: e.enrolledAt,
          }))
        );
      })
      .catch((err) => {
        console.error("Failed to load enrollments:", err);
      })
      .finally(() => setLoading(false));
  }, [user?.uid]);

  return { enrollments, loading };
}
