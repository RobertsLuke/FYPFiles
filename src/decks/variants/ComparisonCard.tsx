import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface ComparisonItem {
  label: string;
  values: string[];
}

interface Props {
  title?: string;
  headers: string[];
  items: ComparisonItem[];
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function ComparisonCard({ title, headers, items, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "comparison",
    behavior: "two-sided",
    front: {
      text: question,
      component: {
        type: "comparison",
        props: { title, headers, items },
      },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
