type StepListProps = {
  steps: string[];
};

// 차례대로 해야 하는 일을 번호와 함께 나열한다
export function StepList({ steps }: StepListProps) {
  return (
    <ol className="flex flex-col gap-5">
      {steps.map((step, index) => (
        <li key={step} className="flex flex-col gap-1">
          <span className="text-t7 font-semibold text-brand">
            {index + 1}단계
          </span>
          <span className="text-t5 font-semibold">{step}</span>
        </li>
      ))}
    </ol>
  );
}
