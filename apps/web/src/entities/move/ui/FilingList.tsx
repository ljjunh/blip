import Link from "next/link";
import { Card, ListRow, StateMessage } from "@blip/ui";
import {
  filingMonths,
  FILINGS_EMPTY_DESCRIPTION,
  FILINGS_EMPTY_TITLE,
  FILINGS_NOTE,
  filterFilings,
  resolveFilingFilter,
} from "../model/filing-text";
import type { FilingEntry } from "../model/move";
import { FilingFilterNav } from "./FilingFilterNav";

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
        <FilingFilterNav
          entries={entries}
          current={filter}
          hrefOf={(next) => (next === "all" ? path : `${path}?by=${next}`)}
        />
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
