import { Avatar } from "./Avatar";

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
};

export function ListRow({ title, subtitle, value }: ListRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Avatar name={title} />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-t5 font-medium">{title}</p>
        {subtitle && <p className="text-t7 text-secondary">{subtitle}</p>}
      </div>
      {value && (
        <p className="shrink-0 text-t5 font-semibold tabular-nums">{value}</p>
      )}
    </div>
  );
}
