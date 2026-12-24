type FilterChipProps = {
  children: string;
  selected?: boolean;
};

const STATE_CLASS = {
  selected: "bg-inverse font-semibold text-on-brand",
  default: "bg-layered font-medium text-secondary",
};

export function FilterChip({ children, selected = false }: FilterChipProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-2 text-t6 whitespace-nowrap ${
        STATE_CLASS[selected ? "selected" : "default"]
      }`}
    >
      {children}
    </span>
  );
}
