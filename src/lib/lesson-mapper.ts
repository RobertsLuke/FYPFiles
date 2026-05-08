/**
 * Lesson mapper — converts Firebase Data Connect SDK types to the app's
 * Lesson/Node/Granule types from models.ts.
 *
 * This is the serialisation boundary: the SDK types come from the GraphQL
 * schema, and models.ts types are what Arthur and DeckPlayer consume.
 */

import type { Lesson, Node, Granule, Concept, GlossaryEntry, TeachingComponentDecl } from "../arthur/core/models";
import type { GetLessonData } from "@dataconnect/generated";

type SDKLesson = NonNullable<GetLessonData["lesson"]>;
type SDKNode = SDKLesson["nodes"][number];
type SDKGranule = SDKNode["granules"][number];

export function mapToLesson(sdk: SDKLesson): Lesson {
  return {
    id: sdk.id,
    title: sdk.title,
    totalPoints: sdk.totalPoints,
    groundingThreshold: sdk.groundingThreshold,
    ...(sdk.lessonType !== "general" && { lessonType: sdk.lessonType as "general" | "coding" }),
    nodes: sdk.nodes.map(mapNode),
    ...(sdk.glossaryEntries.length > 0 && {
      glossary: sdk.glossaryEntries.map(mapGlossary),
    }),
  };
}

function mapNode(sdk: SDKNode): Node {
  return {
    id: sdk.id,
    title: sdk.title,
    order: sdk.order,
    granules: sdk.granules.map(mapGranule),
  };
}

function mapGranule(sdk: SDKGranule): Granule {
  return {
    id: sdk.id,
    order: sdk.order,
    points: sdk.points,
    concepts: sdk.concepts.map(mapConcept),
    teach: sdk.teach,
    verifyQuestion: sdk.verifyQuestion,
    verifyAccept: sdk.verifyAccept,
    ...(sdk.verifyPassThreshold != null && { verifyPassThreshold: sdk.verifyPassThreshold }),
    ...(sdk.teachingComponents.length > 0 && {
      teachingComponents: sdk.teachingComponents.map(mapTeachingComponent),
    }),
  };
}

function mapConcept(sdk: { conceptKey: string; detail: string }): Concept {
  return { id: sdk.conceptKey, detail: sdk.detail };
}

function mapGlossary(sdk: { term: string; aliases?: string[] | null; definition: string }): GlossaryEntry {
  return {
    term: sdk.term,
    ...(sdk.aliases && { aliases: sdk.aliases }),
    definition: sdk.definition,
  };
}

function mapTeachingComponent(sdk: { type: string; description?: string | null; props: string }): TeachingComponentDecl {
  return {
    type: sdk.type,
    props: JSON.parse(sdk.props),
    ...(sdk.description && { description: sdk.description }),
  };
}

/**
 * Extract deck variants from the SDK lesson data in the format
 * the deck generator expects. This replaces the YAML-based extraction.
 */
export function extractDeckVariants(sdk: SDKLesson) {
  const allVariants: { granuleId: string; variant: { type: string; concepts: string[]; question?: string; answer?: string; sentence?: string; hint?: string; options?: { label: string; correct?: boolean }[]; pairs?: { left: string; right: string }[] } }[] = [];

  for (const node of sdk.nodes) {
    for (const granule of node.granules) {
      // Deck variants from the database
      for (const dv of granule.deckVariants) {
        const parsed: any = {
          type: dv.type,
          concepts: dv.conceptKeys,
          question: dv.question ?? undefined,
          answer: dv.answer ?? undefined,
          sentence: dv.sentence ?? undefined,
          hint: dv.hint ?? undefined,
        };
        if (dv.type === "code-exercise" && dv.options) {
          // code-exercise stores its props (starterCode, outputLines, etc.) in the options JSON field
          parsed.props = JSON.parse(dv.options);
        } else {
          parsed.options = dv.options ? JSON.parse(dv.options) : undefined;
        }
        parsed.pairs = dv.pairs ? JSON.parse(dv.pairs) : undefined;
        allVariants.push({ granuleId: granule.id, variant: parsed });
      }
      // Auto-generate a classic flashcard from verify_question (skip for coding lessons)
      if (sdk.lessonType !== "coding") {
        allVariants.push({
          granuleId: granule.id,
          variant: {
            type: "classic-flashcard",
            concepts: granule.concepts.map((c) => c.conceptKey),
            question: granule.verifyQuestion.trim(),
            answer: granule.verifyAccept.join("; "),
          },
        });
      }
    }
  }

  return { title: sdk.title, variants: allVariants };
}
