import { Card } from "../card/Card";
import type { CardVariantDef } from "../card/types";

interface Props {
  src: string;
  alt: string;
  caption: string;
  question: string;
  answer: string;
  onRate?: (rating: number) => void;
}

export function ImageQuestionCard({ src, alt, caption, question, answer, onRate }: Props) {
  const variant: CardVariantDef = {
    variantType: "image-question",
    behavior: "two-sided",
    front: {
      text: question,
      component: {
        type: "image",
        props: { src, alt, caption },
      },
    },
    back: { text: answer },
  };

  return <Card variant={variant} onRate={onRate} rotation={0} />;
}
