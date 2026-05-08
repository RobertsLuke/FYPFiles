import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  label: string;
  content: string;
  question?: string;
  onRate?: (rating: number) => void;
}

export function RevealCard({ label, content, question, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "reveal", props: { label, content } },
    },
    back: { text: content },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
