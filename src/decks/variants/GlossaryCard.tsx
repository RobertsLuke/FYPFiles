import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface GlossaryEntry {
  term: string;
  definition: string;
}

interface Props {
  entries: GlossaryEntry[];
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function GlossaryCard({ entries, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "glossary", props: { entries } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
