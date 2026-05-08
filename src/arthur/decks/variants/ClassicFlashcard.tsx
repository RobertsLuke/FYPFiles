import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function ClassicFlashcard({ question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: { text: question },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
