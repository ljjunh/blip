import { Avatar } from "./Avatar";
import { TONE_CLASS } from "./tone";
import type { Tone } from "./tone";
import { ChevronIcon } from "./ChevronIcon";

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: Tone;
  valueSub?: string;
  chevron?: boolean;
};

export function ListRow({
  title,
  subtitle,
  value,
  valueTone,
  valueSub,
  chevron,
}: ListRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Avatar name={title} />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-t5 font-medium">{title}</p>
        {subtitle && (
          <p className="truncate text-t7 text-secondary">{subtitle}</p>
        )}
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
      {chevron && <ChevronIcon />}
    </div>
  );
}
