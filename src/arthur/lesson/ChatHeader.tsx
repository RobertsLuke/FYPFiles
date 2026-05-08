import type { ReactNode } from "react";
import { ChipRail, type Chip } from "./ChipRail";

interface Props {
  onBack: () => void;
  chips: Chip[];
  settingsSlot: ReactNode;
}

export function ChatHeader({ onBack, chips, settingsSlot }: Props) {
  return (
    <header className="lesson-header">
      <button type="button" className="lesson-icon-btn" aria-label="Back" onClick={onBack}>‹</button>
      <ChipRail chips={chips} />
      {settingsSlot}
    </header>
  );
}
