import { useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ChatMessage } from "../hooks/useTutorSession";
import type { GlossaryEntry } from "../core/models";
import { preprocessGlossary } from "../components/chat/glossary-linker";
import { GlossaryTooltip } from "../components/chat/GlossaryTooltip";
import { resolveComponent } from "../components/teaching/component-dispatch";

interface Props {
  message: ChatMessage;
  glossary?: GlossaryEntry[];
  onComponentAnswer?: (answer: string) => void;
  isBlurred?: boolean;
}

/** Frameless tutor message · locked from lesson-comp-chat-v3. */
export function TutorMessage({ message, glossary, onComponentAnswer, isBlurred }: Props) {
  const isComponent = message.role === "component";

  if (isComponent && message.components?.length) {
    const isInteractiveVerify = (t: string) =>
      ["quiz", "fill-blank", "drag-match"].includes(t);
    const hasInteractiveVerify = message.components.some((c) => isInteractiveVerify(c.type));

    // Check if this is a verify state where code-exercise should get Submit
    const isVerifyState = ["micro_verify_ask", "proficiency_verify", "spaced_recall"].includes(message.state);
    const hasCodeVerify = isVerifyState && message.components.some((c) => c.type === "code-exercise");

    if (hasInteractiveVerify || hasCodeVerify) {
      return (
        <div className="message-components">
          {message.components.map((comp, i) => {
            const Component = resolveComponent(comp.type);
            if (!Component) return null;
            const extra: Record<string, unknown> = {};

            if (isInteractiveVerify(comp.type) && onComponentAnswer) {
              extra.onAnswer = (answer: string, correct: boolean) => {
                onComponentAnswer(`[COMPONENT:${correct ? "CORRECT" : "INCORRECT"}] ${answer}`);
              };
            }

            if (comp.type === "code-exercise") {
              if (hasCodeVerify && onComponentAnswer) {
                // Verification mode: editor with Submit
                extra.style = "exercise";
                extra.onAnswer = (answer: string) => {
                  onComponentAnswer(`[CODE]\n${answer}`);
                };
              } else {
                // Teaching mode: editor with Run + terminal
                extra.style = "paired";
                extra.code = comp.props.starterCode;
              }
            }

            return <Component key={i} {...comp.props} {...extra} />;
          })}
        </div>
      );
    }

    return (
      <BlurrableContent isBlurred={!!isBlurred}>
        <div className="message-components">
          {message.components.map((comp, i) => {
            const Component = resolveComponent(comp.type);
            if (!Component) return null;
            const codeExtra = comp.type === "code-exercise"
              ? { style: "paired", code: comp.props.starterCode, outputLines: comp.props.outputLines ?? [] }
              : {};
            return <Component key={i} {...comp.props} {...codeExtra} />;
          })}
        </div>
      </BlurrableContent>
    );
  }

  if (isComponent) return null;

  return (
    <BlurrableContent isBlurred={!!isBlurred}>
      <div className="tutor-msg">
        <TutorContent content={message.content} glossary={glossary} />
      </div>
    </BlurrableContent>
  );
}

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

function TutorContent({ content, glossary }: { content: string; glossary?: GlossaryEntry[] }) {
  const processed = glossary?.length ? preprocessGlossary(content, glossary) : content;
  return (
    <ReactMarkdown
      allowedElements={["p", "strong", "em", "ul", "ol", "li", "br", "a"]}
      unwrapDisallowed
      urlTransform={(url) => url}
      components={{
        a: ({ href, children }) => {
          if (href?.startsWith("glossary:")) {
            try {
              const data = JSON.parse(decodeURIComponent(href.slice("glossary:".length)));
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
