import { Avatar } from "./Avatar";

type StockChipProps = {
  name: string;
};

export function StockChip({ name }: StockChipProps) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-layered py-2 pr-3 pl-2">
      <Avatar name={name} size={24} />
      <span className="text-t6 font-medium whitespace-nowrap">{name}</span>
    </span>
  );
}
