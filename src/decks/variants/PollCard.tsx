import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface PollOption {
  label: string;
  value: string;
}

interface Props {
  question: string;
  options: PollOption[];
  onRate?: (rating: number) => void;
}

export function PollCard({ question, options, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "quiz",
    behavior: "single-sided",
    front: {
      component: { type: "poll", props: { question, options } },
    },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
