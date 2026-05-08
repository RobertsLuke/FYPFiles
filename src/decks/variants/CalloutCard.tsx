import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  type: "info" | "tip" | "warning";
  title?: string;
  content: string;
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function CalloutCard({ type, title, content, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      component: { type: "callout", props: { type, title, content } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
