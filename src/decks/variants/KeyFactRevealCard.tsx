import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  fact: string;
  label?: string;
  detail: string;
  onRate?: (rating: number) => void;
}

export function KeyFactRevealCard({ fact, label, detail, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "key-fact-reveal",
    behavior: "two-sided",
    front: {
      component: {
        type: "key-fact",
        props: { fact, label: label ?? "Do you know?" },
      },
    },
    back: { text: detail },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
