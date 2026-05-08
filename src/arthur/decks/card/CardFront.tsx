import { useMemo } from "react";
import { resolveComponent } from "../../components/teaching/component-dispatch";
import type { CardSideContent } from "./types";

interface Props {
  content: CardSideContent;
  componentProps?: Record<string, unknown>;
}

type AnswerCb = (answer: string, correct: boolean) => void;
type CompleteCb = () => void;

/**
 * Renders the card's "front" face, optionally embedding a teaching component.
 *
 * If the parent passes `componentProps.onComplete`, we wrap the embedded
 * component's `onAnswer` so a user interaction inside the teaching component
 * (e.g. picking a quiz answer, completing a fill-blank) also fires
 * `onComplete()` upstream. This is what makes the SelfRating UI appear on
 * single-sided deck cards after the user finishes interacting.
 */
export function CardFront({ content, componentProps }: Props) {
  const Component = content.component ? resolveComponent(content.component.type) : null;

  const mergedProps = useMemo(() => {
    if (!content.component) return {};
    const original = content.component.props as Record<string, unknown>;
    const incoming = (componentProps ?? {}) as Record<string, unknown>;
    const incomingOnComplete = incoming.onComplete as CompleteCb | undefined;
    const originalOnAnswer = original.onAnswer as AnswerCb | undefined;

    const wrappedOnAnswer: AnswerCb = (answer, correct) => {
      originalOnAnswer?.(answer, correct);
      incomingOnComplete?.();
    };

    return {
      ...original,
      ...incoming,
      // The wrap MUST come last so it overrides any onAnswer from incoming.
      onAnswer: wrappedOnAnswer,
    };
  }, [content.component, componentProps]);

  return (
    <div className="card-front">
      {content.text && <p className="card-text">{content.text}</p>}
      {Component && (
        <div className="card-component">
          <Component {...mergedProps} />
        </div>
      )}
    </div>
  );
}
