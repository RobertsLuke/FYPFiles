import { useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ChatMessage } from "../../hooks/useTutorSession";
import type { GlossaryEntry } from "../../core/models";
import { preprocessGlossary } from "./glossary-linker";
import { GlossaryTooltip } from "./GlossaryTooltip";
import { resolveComponent } from "../teaching/component-dispatch";

interface Props {
  message: ChatMessage;
  glossary?: GlossaryEntry[];
  onComponentAnswer?: (answer: string) => void;
  isBlurred?: boolean;
}

export function MessageBubble({ message, glossary, onComponentAnswer, isBlurred }: Props) {
  const isStudent = message.role === "student";
  const isComponent = message.role === "component";

  // Component-only message
  if (isComponent && message.components?.length) {
    const hasVerification = message.components.some((c) =>
      ["quiz", "fill-blank", "drag-match", "code-exercise"].includes(c.type),
    );

    // If this IS the verification component, don't blur it
    if (hasVerification) {
      return (
        <div className="message-components">
          {message.components.map((comp, i) => {
            const Component = resolveComponent(comp.type);
            if (!Component) return null;
            const isVerification = ["quiz", "fill-blank", "drag-match", "code-exercise"].includes(comp.type);
            const isCode = comp.type === "code-exercise";
            const extraProps = isVerification && onComponentAnswer
              ? {
                  onAnswer: (answer: string, correct: boolean) => {
                    if (isCode) {
                      // Code exercises need LLM evaluation — don't use component fast path
                      onComponentAnswer(`[CODE]\n${answer}`);
                    } else {
                      onComponentAnswer(`[COMPONENT:${correct ? "CORRECT" : "INCORRECT"}] ${answer}`);
                    }
                  },
                }
              : {};
            return <Component key={i} {...comp.props} {...extraProps} />;
          })}
        </div>
      );
    }

    // Teaching components — always wrap so blur transitions smoothly
    return (
      <BlurrableContent isBlurred={!!isBlurred}>
        <div className="message-components">
          {message.components.map((comp, i) => {
            const Component = resolveComponent(comp.type);
            if (!Component) return null;
            return <Component key={i} {...comp.props} />;
          })}
        </div>
      </BlurrableContent>
    );
  }

  if (isComponent) return null;

  // Student messages never blur
  if (isStudent) {
    return (
      <div className="message-bubble student">
        <div className="message-role">You</div>
        <div className="message-content">
          {message.content.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    );
  }

  // Tutor messages — always wrap in BlurrableContent so transitions work
  return (
    <BlurrableContent isBlurred={!!isBlurred}>
      <div className="message-bubble tutor">
        <div className="message-role">Arthur</div>
        <div className="message-content">
          <TutorContent content={message.content} glossary={glossary} />
        </div>
      </div>
    </BlurrableContent>
  );
}

/** Wrapper that blurs content with hold-to-peek. Always renders the wrapper div so CSS transitions work. */
function BlurrableContent({
  isBlurred,
  children,
}: {
  isBlurred: boolean;
  children: React.ReactNode;
}) {
  const [peeking, setPeeking] = useState(false);

  const showBlur = isBlurred && !peeking;

  return (
    <div
      className="blurrable-outer"
      onMouseDown={isBlurred ? () => setPeeking(true) : undefined}
      onMouseUp={isBlurred ? () => setPeeking(false) : undefined}
      onMouseLeave={isBlurred ? () => setPeeking(false) : undefined}
      onTouchStart={isBlurred ? () => setPeeking(true) : undefined}
      onTouchEnd={isBlurred ? () => setPeeking(false) : undefined}
    >
      <div className={`blurrable-wrap ${showBlur ? "blurred" : ""}`}>
        {children}
      </div>
      {showBlur && <div className="blur-peek-label">Hold to peek</div>}
    </div>
  );
}

function TutorContent({
  content,
  glossary,
}: {
  content: string;
  glossary?: GlossaryEntry[];
}) {
  const processed = glossary?.length
    ? preprocessGlossary(content, glossary)
    : content;

  return (
    <ReactMarkdown
      allowedElements={[
        "p", "strong", "em", "ul", "ol", "li", "br", "a",
      ]}
      unwrapDisallowed={true}
      urlTransform={(url) => url}
      components={{
        a: ({ href, children }) => {
          if (href?.startsWith("glossary:")) {
            try {
              const data = JSON.parse(
                decodeURIComponent(href.slice("glossary:".length)),
              );
              return (
                <GlossaryTooltip term={data.term} definition={data.def}>
                  {children}
                </GlossaryTooltip>
              );
            } catch {
              return <>{children}</>;
            }
          }
          return <>{children}</>;
        },
      }}
    >
      {processed}
    </ReactMarkdown>
  );
}
