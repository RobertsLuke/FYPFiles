import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  front: string;
  back: string;
  onRate?: (rating: number) => void;
}

export function FlashcardCard({ front, back, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: { component: { type: "flashcard", props: { front, back } } },
    back: { text: back },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
