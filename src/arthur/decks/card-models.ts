export type CardVariantType =
  | "classic-flashcard"
  | "short-answer"
  | "key-fact-reveal"
  | "image-question"
  | "timeline"
  | "comparison"
  | "quiz"
  | "fill-blank"
  | "drag-match"
  | "flashcard"
  | "reveal"
  | "callout"
  | "accordion"
  | "steps"
  | "video"
  | "glossary"
  | "poll"
  | "code"
  | "terminal"
  | "code-exercise"
  | "drag-match-full";

export type CardBehavior = "single-sided" | "two-sided";

export interface CardSideContent {
  text?: string;
  component?: {
    type: string;
    props: Record<string, unknown>;
  };
}

export interface CardVariantDef {
  variantType: CardVariantType;
  behavior: CardBehavior;
  front: CardSideContent;
  back?: CardSideContent;
}

export interface CardDef {
  id: string;
  sourceGranuleId: string;
  question: string;
  answer: string;
  concepts: string[];
  variants: CardVariantDef[];
}

export interface ResolvedCard {
  cardDefId: string;
  selectedVariant: CardVariantDef;
  rating: number | null;
}

export interface DeckInstance {
  id: string;
  lessonId: string;
  generatedAt: string;
  cards: ResolvedCard[];
}
