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
      // KeyFact was deprecated; route through Callout's "info" tone.
      // Map `label` → title, `fact` → content.
      component: {
        type: "callout",
        props: { type: "info", title: label ?? "Do you know?", content: fact },
      },
    },
    back: { text: detail },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
