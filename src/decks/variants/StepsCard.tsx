import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface StepItem {
  title: string;
  description: string;
}

interface Props {
  steps: StepItem[];
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function StepsCard({ steps, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "steps", props: { steps } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
