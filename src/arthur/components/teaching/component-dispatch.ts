/**
 * Component registry — maps type strings to React component classes.
 *
 * Used to resolve a TeachingComponentDecl into a renderable component.
 */

import { TeachingImage } from "./TeachingImage";
import { TeachingVideo } from "./TeachingVideo";
import { TeachingFlashcard } from "./TeachingFlashcard";
import { TeachingQuiz } from "./TeachingQuiz";
import { TeachingComparison } from "./TeachingComparison";
import { TeachingTimeline } from "./TeachingTimeline";
import { TeachingTable } from "./TeachingTable";
import { TeachingCallout } from "./TeachingCallout";
import { TeachingAccordion } from "./TeachingAccordion";
import { TeachingCode } from "./TeachingCode";
import { TeachingReveal } from "./TeachingReveal";
import { TeachingFillBlank } from "./TeachingFillBlank";
import { TeachingGlossary } from "./TeachingGlossary";
import { TeachingSteps } from "./TeachingSteps";
import { TeachingDragMatch } from "./TeachingDragMatch";
import { TeachingPoll } from "./TeachingPoll";
import { TeachingProgress } from "./TeachingProgress";
import { TeachingChart } from "./TeachingChart";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = React.ComponentType<any>;

const COMPONENT_REGISTRY: Record<string, AnyComponent> = {
  image: TeachingImage,
  video: TeachingVideo,
  flashcard: TeachingFlashcard,
  quiz: TeachingQuiz,
  comparison: TeachingComparison,
  timeline: TeachingTimeline,
  table: TeachingTable,
  callout: TeachingCallout,
  accordion: TeachingAccordion,
  code: TeachingCode,
  reveal: TeachingReveal,
  "fill-blank": TeachingFillBlank,
  glossary: TeachingGlossary,
  steps: TeachingSteps,
  "drag-match": TeachingDragMatch,
  poll: TeachingPoll,
  progress: TeachingProgress,
  chart: TeachingChart,
  // Legacy alias entries — Arthur's old YAMLs may still emit these.
  // All three now route into the unified TeachingCode (style picks the variant).
  "code-exercise": TeachingCode,
  terminal: TeachingCode,
  "code-with-terminal": TeachingCode,
  // Culled — KeyFact was removed; alias to Callout so old data degrades gracefully.
  "key-fact": TeachingCallout,
};

/**
 * Resolve a component type string to its React component.
 * Handles both hyphenated ("fill-blank") and underscored ("fill_blank") names.
 */
export function resolveComponent(type: string): AnyComponent | null {
  // Direct lookup first
  if (COMPONENT_REGISTRY[type]) return COMPONENT_REGISTRY[type];

  // Try converting underscores to hyphens
  const hyphenated = type.replace(/_/g, "-");
  if (COMPONENT_REGISTRY[hyphenated]) return COMPONENT_REGISTRY[hyphenated];

  console.warn(`Unknown component type: "${type}"`);
  return null;
}
