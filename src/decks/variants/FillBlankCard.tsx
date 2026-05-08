import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  sentence: string;
  correctAnswer: string;
  hint?: string;
  onRate?: (rating: number) => void;
}

export function FillBlankCard({ sentence, correctAnswer, hint, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "fill-blank",
    behavior: "single-sided",
    front: {
      component: {
        type: "fill-blank",
        props: { sentence, correctAnswer, hint },
      },
    },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
