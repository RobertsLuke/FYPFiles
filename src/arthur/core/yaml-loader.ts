/**
 * YAML lesson loader.
 *
 * Fetches a YAML lesson file from a URL, parses it, transforms the
 * snake_case YAML keys to camelCase TypeScript models, and validates.
 */

import yaml from "js-yaml";
import type { Lesson, Node, Granule, Concept, GlossaryEntry, TeachingComponentDecl } from "./models";
import { validateLesson } from "./lesson-loader";

// ---------------------------------------------------------------------------
// Raw YAML shapes (snake_case)
// ---------------------------------------------------------------------------

interface RawConcept {
  id: string;
  detail: string;
}

interface RawTeachingComponent {
  type: string;
  description?: string;
  props: Record<string, unknown>;
}

interface RawGranule {
  id: string;
  order: number;
  points: number;
  concepts: RawConcept[];
  teach: string;
  verify_question: string;
  verify_accept: string[];
  verify_pass_threshold?: number;
  teaching_components?: RawTeachingComponent[];
}

interface RawNode {
  id: string;
  title: string;
  order: number;
  granules: RawGranule[];
}

interface RawGlossaryEntry {
  term: string;
  aliases?: string[];
  definition: string;
}

interface RawLesson {
  lesson: {
    id: string;
    title: string;
    total_points: number;
    grounding_threshold: number;
    lesson_type?: "general" | "coding";
    nodes: RawNode[];
    glossary?: RawGlossaryEntry[];
  };
}

// ---------------------------------------------------------------------------
// Transform snake_case → camelCase
// ---------------------------------------------------------------------------

function transformConcept(raw: RawConcept): Concept {
  return { id: raw.id, detail: raw.detail };
}

function transformTeachingComponent(raw: RawTeachingComponent): TeachingComponentDecl {
  return {
    type: raw.type,
    props: raw.props,
    ...(raw.description && { description: raw.description }),
  };
}

function transformGranule(raw: RawGranule): Granule {
  return {
    id: raw.id,
    order: raw.order,
    points: raw.points,
    concepts: raw.concepts.map(transformConcept),
    teach: raw.teach.trim(),
    verifyQuestion: raw.verify_question.trim(),
    verifyAccept: raw.verify_accept,
    ...(raw.verify_pass_threshold !== undefined && {
      verifyPassThreshold: raw.verify_pass_threshold,
    }),
    ...(raw.teaching_components && {
      teachingComponents: raw.teaching_components.map(transformTeachingComponent),
    }),
  };
}

function transformNode(raw: RawNode): Node {
  return {
    id: raw.id,
    title: raw.title,
    order: raw.order,
    granules: raw.granules.map(transformGranule),
  };
}

function transformGlossaryEntry(raw: RawGlossaryEntry): GlossaryEntry {
  return {
    term: raw.term,
    ...(raw.aliases && { aliases: raw.aliases }),
    definition: raw.definition.trim(),
  };
}

function transformLesson(raw: RawLesson): Lesson {
  const src = raw.lesson;
  return {
    id: src.id,
    title: src.title,
    totalPoints: src.total_points,
    groundingThreshold: src.grounding_threshold,
    ...(src.lesson_type && { lessonType: src.lesson_type }),
    nodes: src.nodes.map(transformNode),
    ...(src.glossary && {
      glossary: src.glossary.map(transformGlossaryEntry),
    }),
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Fetches and parses a YAML lesson file, returning a validated Lesson object.
 *
 * @param url - URL to fetch (e.g. "/data/microscopy.yaml" for Vite public dir)
 */
export async function loadLessonFromYaml(url: string): Promise<Lesson> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to load lesson from ${url}: ${response.status} ${response.statusText}`,
    );
  }
  const text = await response.text();
  const raw = yaml.load(text) as RawLesson;

  if (!raw?.lesson) {
    throw new Error(`Invalid YAML structure: missing top-level "lesson" key`);
  }

  const lesson = transformLesson(raw);
  validateLesson(lesson);
  return lesson;
}
