export type Tone = "up" | "down" | "neutral";

type DataRowProps = {
  label: string;
  labelSub?: string;
  value: string;
  valueSub?: string;
  valueSubTone?: Tone;
};

const TONE_CLASS: Record<Tone, string> = {
  up: "text-up",
  down: "text-down",
  neutral: "text-tertiary",
};

export function DataRow({
  label,
  labelSub,
  value,
  valueSub,
  valueSubTone = "neutral",
}: DataRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-t5 text-secondary">{label}</p>
        {labelSub && <p className="text-t7 text-tertiary">{labelSub}</p>}
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <p className="text-t5 font-semibold">{value}</p>
        {valueSub && (
          <p className={`text-t7 font-medium ${TONE_CLASS[valueSubTone]}`}>
            {valueSub}
          </p>
        )}
      </div>
    </div>
  );
}
