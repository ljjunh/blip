import Link from "next/link";
import { Card, FilterChip, ListRow, StateMessage } from "@blip/ui";
import {
  filingFilterChips,
  filingMonths,
  FILINGS_EMPTY_DESCRIPTION,
  FILINGS_EMPTY_TITLE,
  FILINGS_NOTE,
  filterFilings,
  resolveFilingFilter,
} from "../model/filing-text";
import type { FilingEntry } from "../model/move";

type FilingListProps = {
  stockCode: string;
  entries: FilingEntry[];
  by: unknown;
};

export function FilingList({ stockCode, entries, by }: FilingListProps) {
  if (entries.length === 0) {
    return (
      <StateMessage
        title={FILINGS_EMPTY_TITLE}
        description={FILINGS_EMPTY_DESCRIPTION}
      />
    );
  }

  const filter = resolveFilingFilter(entries, by);
  const path = `/stocks/${stockCode}/filings`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <nav aria-label="공시 구분" className="flex gap-2">
          {filingFilterChips(entries, filter).map((chip) => (
            <Link
              key={chip.filter}
              href={chip.filter === "all" ? path : `${path}?by=${chip.filter}`}
              replace
              aria-current={chip.selected ? "true" : undefined}
            >
              <FilterChip selected={chip.selected}>{chip.label}</FilterChip>
            </Link>
          ))}
        </nav>
        <p className="px-1 text-t7 text-tertiary">{FILINGS_NOTE}</p>
      </div>
      {filingMonths(filterFilings(entries, filter)).map((month) => (
        <section key={month.key} className="flex flex-col gap-2">
          <h2 className="px-1 text-t6 font-semibold">{month.label}</h2>
          <Card>
            <ul>
              {month.rows.map((row) => (
                <li key={row.rceptNo}>
                  <Link href={`/filings/${row.rceptNo}`}>
                    <ListRow
                      title={row.name}
                      subtitle={row.caption}
                      value={row.change}
                      valueTone={row.tone}
                      valueSub={row.ratio}
                      chevron
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      ))}
    </div>
  );
}
