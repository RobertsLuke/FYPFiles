import { resolveComponent } from "../teaching/component-dispatch";
import type { CardSideContent } from "./types";

interface Props {
  content: CardSideContent;
  componentProps?: Record<string, unknown>;
}

export function CardFront({ content, componentProps }: Props) {
  const Component = content.component ? resolveComponent(content.component.type) : null;

  return (
    <div className="card-front">
      {content.text && <p className="card-text">{content.text}</p>}
      {Component && (
        <div className="card-component">
          <Component {...content.component!.props} {...componentProps} />
        </div>
      )}
    </div>
  );
}
