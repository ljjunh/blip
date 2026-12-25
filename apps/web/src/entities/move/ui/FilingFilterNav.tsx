import Link from "next/link";
import { FilterChip } from "@blip/ui";
import { filingFilterChips } from "../model/filing-text";
import type { FilingFilter } from "../model/filing-text";
import type { FilingEntry } from "../model/move";

type FilingFilterNavProps = {
  entries: FilingEntry[];
  current: FilingFilter;
  // 필터를 누르면 갈 주소
  hrefOf: (filter: FilingFilter) => string;
};

export function FilingFilterNav({
  entries,
  current,
  hrefOf,
}: FilingFilterNavProps) {
  return (
    <nav aria-label="공시 구분" className="flex gap-2">
      {filingFilterChips(entries, current).map((chip) => (
        <Link
          key={chip.filter}
          href={hrefOf(chip.filter)}
          replace
          aria-current={chip.selected ? "true" : undefined}
        >
          <FilterChip selected={chip.selected}>{chip.label}</FilterChip>
        </Link>
      ))}
    </nav>
  );
}
