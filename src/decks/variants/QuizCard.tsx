import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface QuizOption {
  label: string;
  correct: boolean;
}

interface Props {
  question: string;
  options: QuizOption[];
  explanation?: string;
  onRate?: (rating: number) => void;
}

export function QuizCard({ question, options, explanation, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "quiz",
    behavior: "single-sided",
    front: {
      component: {
        type: "quiz",
        props: { question, options, explanation },
      },
    },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
