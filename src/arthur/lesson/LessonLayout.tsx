import { useState, type ReactNode } from "react";
import { ChatHeader } from "./ChatHeader";
import { Sidebars } from "./Sidebars";
import type { Chip } from "./ChipRail";
import "./lesson.css";

interface Props {
  onBack: () => void;
  chips: Chip[];
  settingsSlot: ReactNode;
  /** Chat scroll content — usually <FramelessChat ... /> */
  children: ReactNode;
  /** Input footer — usually <PillInput ... />. Omit for chrome-only contexts (e.g. deck player). */
  input?: ReactNode;
}

/**
 * Top-level lesson page shell. Hosts:
 *  - ChatHeader (back · chip rail · settings)
 *  - Left + right sidebars (overlay, collapsed by default)
 *  - Frameless chat column (centred, max 760px)
 *  - Floating pill input at the bottom
 */
export function LessonLayout({ onBack, chips, settingsSlot, children, input }: Props) {
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  const stageClass = [
    "lesson-stage",
    leftOpen ? "left-open" : "",
    rightOpen ? "right-open" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className="lesson-layout">
      <ChatHeader onBack={onBack} chips={chips} settingsSlot={settingsSlot} />
      <section className={stageClass}>
        <Sidebars
          leftOpen={leftOpen}
          rightOpen={rightOpen}
          onToggleLeft={() => setLeftOpen((v) => !v)}
          onToggleRight={() => setRightOpen((v) => !v)}
        />
        <div className="lesson-chat-col">
          {children}
          {input}
        </div>
      </section>
    </div>
  );
}
