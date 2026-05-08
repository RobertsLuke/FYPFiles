import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  lines: { type: "output" | "input" | "error"; text: string }[];
  label?: string;
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function TerminalCard({ lines, label, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "classic-flashcard",
    behavior: "two-sided",
    front: {
      text: question,
      // Alias `terminal` resolves to TeachingCode; pass style explicitly.
      component: { type: "terminal", props: { style: "terminal", lines, label } },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
