import { useEffect, useRef } from "react";
import type { ChatMessage } from "../../hooks/useTutorSession";
import type { GlossaryEntry } from "../../core/models";
import { MessageBubble } from "./MessageBubble";

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
  glossary?: GlossaryEntry[];
  onComponentAnswer?: (answer: string) => void;
  blurBeforeIndex?: number | null;
}

export function ChatWindow({ messages, isLoading, glossary, onComponentAnswer, blurBeforeIndex }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="chat-window">
      {messages.map((msg, idx) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          glossary={glossary}
          onComponentAnswer={onComponentAnswer}
          isBlurred={blurBeforeIndex !== null && blurBeforeIndex !== undefined && idx < blurBeforeIndex}
        />
      ))}
      {isLoading && (
        <div className="message-bubble tutor loading">
          <div className="message-role">Arthur</div>
          <div className="message-content">
            <div className="typing-indicator">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
