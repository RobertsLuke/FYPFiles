import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  code: string;
  language?: string;
  caption?: string;
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function CodeCard({ code, language, caption, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "code", props: { code, language, caption } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
