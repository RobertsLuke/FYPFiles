import { useState } from "react";
import "./teaching.css";

interface PollOption {
  label: string;
  value: string;
}

interface Props {
  question: string;
  options: PollOption[];
  onVote?: (value: string) => void;
}

export function TeachingPoll({ question, options, onVote }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    onVote?.(selected);
  };

  return (
    <div className="teaching-poll">
      <p className="poll-question">{question}</p>
      <div className="poll-options">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`poll-option ${selected === opt.value ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="poll"
              value={opt.value}
              checked={selected === opt.value}
              onChange={() => setSelected(opt.value)}
              disabled={submitted}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      {!submitted && (
        <button
          className="poll-submit"
          onClick={handleSubmit}
          disabled={!selected}
        >
          Submit
        </button>
      )}
      {submitted && (
        <p className="poll-thanks">Thanks for your response!</p>
      )}
    </div>
  );
}
