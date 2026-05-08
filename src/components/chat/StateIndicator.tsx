import { State } from "../../core/models";

const STATE_LABELS: Record<State, string> = {
  [State.GROUNDING]: "Grounding",
  [State.SKIP_LOGIC]: "Evaluating",
  [State.TEACHING]: "Teaching",
  [State.MICRO_VERIFY_ASK]: "Checking In",
  [State.MICRO_VERIFY_EVALUATE]: "Evaluating",
  [State.MACRO_VERIFY]: "Node Review",
  [State.PROFICIENCY_CHECKPOINT]: "Checking Progress",
  [State.PROFICIENCY_VERIFY]: "Catch-up",
  [State.SPACED_RECALL]: "Quick Recall",
  [State.VERIFY_FEEDBACK]: "Feedback",
  [State.QUESTION_ANSWERING]: "Answering",
  [State.BRIDGE]: "Bridging",
  [State.FINAL_VERIFICATION]: "Final Check",
  [State.CONSOLIDATION]: "Consolidation",
  [State.METRICS]: "Complete",
  [State.BACK_ON_TRACK]: "Redirecting",
  [State.CLARIFY]: "Clarifying",
  [State.RE_TEACH]: "Re-teaching",
  [State.HELP_ME_HELP_YOU]: "Helping",
  [State.SESSION_RESUMING]: "Resuming",
};

interface Props {
  state: State;
}

export function StateIndicator({ state }: Props) {
  return (
    <div className="state-indicator">
      <span className="state-dot" />
      <span className="state-label">{STATE_LABELS[state] ?? state}</span>
    </div>
  );
}
