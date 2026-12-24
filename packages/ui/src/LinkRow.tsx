import { ChevronIcon } from "./ChevronIcon";

type LinkRowProps = {
  children: string;
};

export function LinkRow({ children }: LinkRowProps) {
  return (
    <span className="flex items-center justify-between gap-3 py-3">
      <span className="text-t5 font-medium">{children}</span>
      <ChevronIcon />
    </span>
  );
}
