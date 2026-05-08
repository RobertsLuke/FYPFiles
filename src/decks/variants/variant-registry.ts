import type { CardVariantType } from "../card-models";

export const variantMeta: Record<CardVariantType, { label: string; behavior: string; description: string }> = {
  "classic-flashcard": {
    label: "Classic Flashcard",
    behavior: "two-sided",
    description: "Simple text question on front, text answer on back.",
  },
  "short-answer": {
    label: "Short Answer",
    behavior: "two-sided",
    description: "Question with typed input, then reveal the correct answer.",
  },
  "key-fact-reveal": {
    label: "Key Fact Reveal",
    behavior: "two-sided",
    description: "Key fact prompt on front, detailed explanation on back.",
  },
  "image-question": {
    label: "Image + Question",
    behavior: "two-sided",
    description: "Image with a question on front, answer on back.",
  },
  timeline: {
    label: "Timeline",
    behavior: "two-sided",
    description: "Timeline component with question on front, answer on back.",
  },
  comparison: {
    label: "Comparison",
    behavior: "two-sided",
    description: "Comparison table with question on front, answer on back.",
  },
  quiz: {
    label: "Quiz (Multiple Choice)",
    behavior: "single-sided",
    description: "Multiple choice question with instant feedback. Self-rate after answering.",
  },
  "fill-blank": {
    label: "Fill in the Blank",
    behavior: "single-sided",
    description: "Sentence with a blank to fill. Self-rate after answering.",
  },
  "drag-match": {
    label: "Drag & Match",
    behavior: "single-sided",
    description: "Match pairs by dragging or clicking. Self-rate after checking.",
  },
  flashcard: {
    label: "Flashcard (Component)",
    behavior: "two-sided",
    description: "Embedded flip flashcard component inside a deck card.",
  },
  reveal: {
    label: "Reveal",
    behavior: "two-sided",
    description: "Hidden content revealed on click, with answer on back.",
  },
  callout: {
    label: "Callout",
    behavior: "two-sided",
    description: "Info, tip, or warning callout with a question to answer.",
  },
  accordion: {
    label: "Accordion",
    behavior: "two-sided",
    description: "Collapsible sections with a question on front, answer on back.",
  },
  steps: {
    label: "Steps",
    behavior: "two-sided",
    description: "Numbered procedure with a question about the process.",
  },
  video: {
    label: "Video",
    behavior: "two-sided",
    description: "Video clip with a question on front, answer on back.",
  },
  glossary: {
    label: "Glossary",
    behavior: "two-sided",
    description: "Term definitions with a question to test understanding.",
  },
  poll: {
    label: "Poll / Confidence",
    behavior: "single-sided",
    description: "Opinion or confidence poll. Self-rate after submitting.",
  },
  code: {
    label: "Code",
    behavior: "two-sided",
    description: "Syntax-highlighted code snippet with a question about it.",
  },
  terminal: {
    label: "Terminal",
    behavior: "two-sided",
    description: "Terminal output with a question about what it shows.",
  },
  "code-exercise": {
    label: "Code Exercise",
    behavior: "single-sided",
    description: "Write or fix code in an editor. Self-rate after submitting.",
  },
  "drag-match-full": {
    label: "Drag & Match (Full Card)",
    behavior: "single-sided",
    description: "Drag-match fills the entire card surface. The component IS the card.",
  },
};
