import type { DeckCard } from "../deck-generator";
import { ClassicFlashcard } from "../variants/ClassicFlashcard";
import { QuizCard } from "../variants/QuizCard";
import { FillBlankCard } from "../variants/FillBlankCard";
import { DragMatchFullCard } from "../variants/DragMatchFullCard";
import { ShortAnswerCard } from "../variants/ShortAnswerCard";
import { CoverCard } from "../variants/CoverCard";
import { CodeExerciseCard } from "../variants/CodeExerciseCard";

interface Props {
  card: DeckCard;
  onRate: (rating: number) => void;
  /** For non-rating advance (e.g. the cover card's "Begin" button). */
  onAdvance: () => void;
}

export function DeckCardRenderer({ card, onRate, onAdvance }: Props) {
  const v = card.variant;

  switch (v.type) {
    case "cover":
      return <CoverCard title={v.question!} onContinue={onAdvance} />;

    case "quiz":
      return (
        <QuizCard
          question={v.question!}
          options={v.options!.map((o) => ({ label: o.label, correct: !!o.correct }))}
          onRate={onRate}
        />
      );

    case "fill-blank":
      return (
        <FillBlankCard
          sentence={v.sentence!}
          correctAnswer={v.answer!}
          hint={v.hint}
          onRate={onRate}
        />
      );

    case "drag-match":
      return (
        <DragMatchFullCard
          pairs={v.pairs!}
          onRate={onRate}
        />
      );

    case "short-answer":
      return (
        <ShortAnswerCard
          question={v.question!}
          answer={v.answer!}
          onRate={onRate}
        />
      );

    case "code-exercise": {
      const codeProps = (v as any).props ?? {};
      return (
        <CodeExerciseCard
          prompt={v.question ?? ""}
          starterCode={codeProps.starterCode ?? v.answer ?? ""}
          language={codeProps.language ?? "python"}
          mode={codeProps.code ? "fix" : "write"}
          expectedOutput={codeProps.expectedOutput}
          outputLines={codeProps.outputLines}
          hint={v.hint}
          onRate={onRate}
        />
      );
    }

    case "classic-flashcard":
    default:
      return (
        <ClassicFlashcard
          question={v.question!}
          answer={v.answer!}
          onRate={onRate}
        />
      );
  }
}
