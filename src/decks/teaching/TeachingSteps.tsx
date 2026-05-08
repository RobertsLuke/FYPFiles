import "./teaching.css";

interface StepItem {
  title: string;
  description: string;
}

interface Props {
  steps: StepItem[];
}

export function TeachingSteps({ steps }: Props) {
  return (
    <ol className="teaching-steps">
      {steps.map((step, i) => (
        <li key={i} className="step-item">
          <span className="step-number">{i + 1}</span>
          <div className="step-content">
            <strong>{step.title}</strong>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
