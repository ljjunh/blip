import Link from "next/link";
import { Card, LinkRow, ListRow, StateMessage } from "@blip/ui";
import { filterFilings, resolveFilingFilter } from "../model/filing-text";
import type { WeeklyMoves } from "../model/move";
import { moveDays, MOVES_NOTE, movesHref } from "../model/moves-text";
import { FilingFilterNav } from "./FilingFilterNav";

type MoveDayListProps = {
  moves: WeeklyMoves;
  by: unknown;
};

export function MoveDayList({
  moves: { until, entries, olderUntil },
  by,
}: MoveDayListProps) {
  if (entries.length === 0) {
    return (
      <StateMessage
        title={"이 기간에는 크게 움직인\n큰손이 없어요"}
        description="지분이 1%p 이상 바뀐 공시가 올라오면 여기에 모여요."
      />
    );
  }

  const filter = resolveFilingFilter(entries, by);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <FilingFilterNav
          entries={entries}
          current={filter}
          hrefOf={(next) => movesHref(next, until)}
        />
        <p className="px-1 text-t7 whitespace-pre-line text-tertiary">
          {MOVES_NOTE}
        </p>
      </div>
      {moveDays(filterFilings(entries, filter)).map((day) => (
        <section key={day.key} className="flex flex-col gap-2">
          <h2 className="px-1 text-t6 font-semibold">{day.label}</h2>
          <Card>
            <ul>
              {day.rows.map((row) => (
                <li key={row.rceptNo}>
                  <Link href={`/filings/${row.rceptNo}`}>
                    <ListRow
                      title={row.name}
                      subtitle={row.companyName}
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
      {olderUntil && (
        <Card>
          <Link href={movesHref(filter, olderUntil)} className="block">
            <LinkRow>이전 움직임 더 보기</LinkRow>
          </Link>
        </Card>
      )}
    </div>
  );
}
