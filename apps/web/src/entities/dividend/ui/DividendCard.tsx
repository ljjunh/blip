import { Card, DataRow, SectionHeader } from "@blip/ui";
import type { YearlyDividend } from "../model/dividend";
import {
  dividendEmptyNote,
  dividendHeadline,
  dividendRows,
} from "../model/dividend-text";
import { DIVIDEND_QUESTION } from "../model/question";

type DividendCardProps = {
  dividends: YearlyDividend[];
  latestYear?: number;
};

export function DividendCard({ dividends, latestYear }: DividendCardProps) {
  const rows = dividendRows(dividends);
  const emptyNote = dividendEmptyNote(dividends, latestYear);

  return (
    <Card>
      <SectionHeader
        eyebrow={DIVIDEND_QUESTION}
        title={dividendHeadline(dividends, latestYear)}
      />
      {emptyNote && <p className="text-t6 text-secondary">{emptyNote}</p>}
      {rows.map((row) => (
        <DataRow
          key={row.year}
          label={`${row.year}년`}
          value={row.value}
          valueSub={row.change?.text}
          valueSubTone={row.change?.tone}
        />
      ))}
      {rows.length > 0 && (
        <p className="pt-2 text-t7 text-tertiary">
          한 주를 갖고 있으면 받는 현금이에요. 보통주 기준이에요.
        </p>
      )}
    </Card>
  );
}
