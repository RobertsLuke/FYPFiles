import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface MatchPair {
  left: string;
  right: string;
}

interface Props {
  pairs: MatchPair[];
  onRate?: (rating: number) => void;
}

export function DragMatchCard({ pairs, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "drag-match",
    behavior: "single-sided",
    front: {
      component: {
        type: "drag-match",
        props: { pairs },
      },
    },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
