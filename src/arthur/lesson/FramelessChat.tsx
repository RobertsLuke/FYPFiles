import { useEffect, useRef } from "react";
import type { ChatMessage } from "../hooks/useTutorSession";
import type { GlossaryEntry } from "../core/models";
import { TutorMessage } from "./TutorMessage";
import { StudentMessage } from "./StudentMessage";
import { TypingLoader } from "./TypingLoader";

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
  glossary?: GlossaryEntry[];
  onComponentAnswer?: (answer: string) => void;
  blurBeforeIndex?: number | null;
}

export function FramelessChat({
  messages, isLoading, glossary, onComponentAnswer, blurBeforeIndex,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="lesson-chat-scroll">
      {messages.map((msg, idx) => {
        const blurred =
          blurBeforeIndex !== null && blurBeforeIndex !== undefined && idx < blurBeforeIndex;
        if (msg.role === "student") return <StudentMessage key={msg.id} message={msg} />;
        return (
          <TutorMessage
            key={msg.id}
            message={msg}
            glossary={glossary}
            onComponentAnswer={onComponentAnswer}
            isBlurred={blurred}
          />
        );
      })}
      {isLoading && <TypingLoader variant="scramble" />}
      <div ref={bottomRef} />
    </div>
  );
}
