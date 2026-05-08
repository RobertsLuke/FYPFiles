import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface AccordionItem {
  title: string;
  content: string;
}

interface Props {
  items: AccordionItem[];
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function AccordionCard({ items, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "accordion", props: { items } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
