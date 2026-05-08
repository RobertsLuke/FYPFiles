import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface StepItem {
  title: string;
  description: string;
  /** Optional short category label rendered as a centred pill. */
  phase?: string;
  /** Status: done · now · upcoming (default upcoming). */
  status?: "done" | "now" | "upcoming";
}

interface Props {
  title?: string;
  steps: StepItem[];
}

/** Locked from FINALS_v2 — frameless rows with phase pill + hover lift + entry stagger. */
export function TeachingSteps({ title, steps }: Props) {
  const p = usePlayOnMount("tc-steps-block");
  return (
    <div className={p.className} ref={p.ref}>
      {title && <div className="tc-steps-h">{title}</div>}
      <div className="tc-steps">
        {steps.map((step, i) => {
          const status = step.status ?? "upcoming";
          return (
            <div key={i} className={`tc-step tc-step-${status}`}>
              <div className="tc-step-num">{status === "done" ? "✓" : i + 1}</div>
              {step.phase && <span className="tc-step-phase">{step.phase}</span>}
              <div className="tc-step-body">
                <h5>{step.title}</h5>
                <p>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
