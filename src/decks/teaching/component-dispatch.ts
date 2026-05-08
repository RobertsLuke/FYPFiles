import { TeachingTimeline } from "./TeachingTimeline";
import { TeachingComparison } from "./TeachingComparison";
import { TeachingQuiz } from "./TeachingQuiz";
import { TeachingFillBlank } from "./TeachingFillBlank";
import { TeachingDragMatch } from "./TeachingDragMatch";
import { TeachingKeyFact } from "./TeachingKeyFact";
import { TeachingImage } from "./TeachingImage";
import { TeachingTable } from "./TeachingTable";
import { TeachingFlashcard } from "./TeachingFlashcard";
import { TeachingReveal } from "./TeachingReveal";
import { TeachingCallout } from "./TeachingCallout";
import { TeachingAccordion } from "./TeachingAccordion";
import { TeachingSteps } from "./TeachingSteps";
import { TeachingCode } from "./TeachingCode";
import { TeachingVideo } from "./TeachingVideo";
import { TeachingGlossary } from "./TeachingGlossary";
import { TeachingPoll } from "./TeachingPoll";
import { TeachingProgress } from "./TeachingProgress";
import { TeachingTerminal } from "./TeachingTerminal";
import { TeachingCodeWithTerminal } from "./TeachingCodeWithTerminal";
import { TeachingCodeExercise } from "./TeachingCodeExercise";

const registry: Record<string, React.ComponentType<any>> = {
  timeline: TeachingTimeline,
  comparison: TeachingComparison,
  quiz: TeachingQuiz,
  "fill-blank": TeachingFillBlank,
  fill_blank: TeachingFillBlank,
  "drag-match": TeachingDragMatch,
  drag_match: TeachingDragMatch,
  "key-fact": TeachingKeyFact,
  key_fact: TeachingKeyFact,
  image: TeachingImage,
  table: TeachingTable,
  flashcard: TeachingFlashcard,
  reveal: TeachingReveal,
  callout: TeachingCallout,
  accordion: TeachingAccordion,
  steps: TeachingSteps,
  code: TeachingCode,
  video: TeachingVideo,
  glossary: TeachingGlossary,
  poll: TeachingPoll,
  progress: TeachingProgress,
  terminal: TeachingTerminal,
  "code-with-terminal": TeachingCodeWithTerminal,
  code_with_terminal: TeachingCodeWithTerminal,
  "code-exercise": TeachingCodeExercise,
  code_exercise: TeachingCodeExercise,
};

export function resolveComponent(type: string): React.ComponentType<any> | null {
  const normalised = type.toLowerCase().replace(/_/g, "-");
  return registry[normalised] ?? registry[type] ?? null;
}
