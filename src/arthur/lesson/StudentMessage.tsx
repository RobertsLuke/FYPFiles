import type { ChatMessage } from "../hooks/useTutorSession";

interface Props {
  message: ChatMessage;
}

export function StudentMessage({ message }: Props) {
  return (
    <div className="student-msg">
      {message.content.split("\n").map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}
