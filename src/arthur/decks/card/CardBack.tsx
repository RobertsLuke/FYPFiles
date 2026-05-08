import { resolveComponent } from "../../components/teaching/component-dispatch";
import { SelfRating } from "./SelfRating";
import type { CardSideContent } from "./types";

interface Props {
  content: CardSideContent;
  onRate: (rating: number) => void;
}

export function CardBack({ content, onRate }: Props) {
  const Component = content.component ? resolveComponent(content.component.type) : null;

  return (
    <div className="card-back">
      <div className="card-back-content">
        {content.text && <p className="card-text">{content.text}</p>}
        {Component && (
          <div className="card-component">
            <Component {...content.component!.props} />
          </div>
        )}
      </div>
      <SelfRating onRate={onRate} />
    </div>
  );
}
