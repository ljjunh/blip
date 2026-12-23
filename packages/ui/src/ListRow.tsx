import { Avatar } from "./Avatar";
import { TONE_CLASS } from "./tone";
import type { Tone } from "./tone";

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: Tone;
  valueSub?: string;
};

export function ListRow({
  title,
  subtitle,
  value,
  valueTone,
  valueSub,
}: ListRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Avatar name={title} />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-t5 font-medium">{title}</p>
        {subtitle && <p className="text-t7 text-secondary">{subtitle}</p>}
      </div>
      {value && (
        <div className="flex shrink-0 flex-col items-end">
          <p
            className={`text-t5 font-semibold tabular-nums ${
              valueTone ? TONE_CLASS[valueTone] : ""
            }`}
          >
            {value}
          </p>
          {valueSub && (
            <p className="text-t7 text-tertiary tabular-nums">{valueSub}</p>
          )}
        </div>
      )}
    </div>
  );
}
