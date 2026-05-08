import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface TimelineEvent {
  date: string;
  title: string;
  description?: string;
}

interface Props {
  events: TimelineEvent[];
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function TimelineCard({ events, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "timeline",
    behavior: "two-sided",
    front: {
      text: question,
      component: {
        type: "timeline",
        props: { events },
      },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
