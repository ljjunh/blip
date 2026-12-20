import { formatKrw } from "@blip/domain";
import { Card, DataRow, SectionHeader } from "@blip/ui";
import type { YearlyFinancial } from "../model/financial";
import { operatingProfitChange } from "../model/operating-profit-text";
import { revenueChange, revenueHeadline } from "../model/revenue-text";
import { RevenueChart } from "./RevenueChart";
import { EARNINGS_QUESTION } from "../model/question";

const CHANGE_CLASS = {
  up: "text-up",
  down: "text-down",
  same: "text-secondary",
} as const;

type EarningsCardProps = {
  financials: YearlyFinancial[];
};

export function EarningsCard({ financials }: EarningsCardProps) {
  const latest = financials[0];
  if (!latest || latest.revenue === null) {
    return null;
  }

  const change = revenueChange(financials);
  const profitChange = operatingProfitChange(financials);

  return (
    <Card>
      <SectionHeader
        eyebrow={EARNINGS_QUESTION}
        title={revenueHeadline(financials) ?? "최근 매출이에요"}
      />
      <div className="flex flex-col pb-4">
        <p className="text-t7 font-medium text-secondary">
          {latest.fiscalYear}년 매출
        </p>
        <p className="text-t1 font-bold">{formatKrw(latest.revenue)}</p>
        {change && (
          <p
            className={`text-t6 font-medium ${CHANGE_CLASS[change.direction]}`}
          >
            {change.text}
          </p>
        )}
      </div>
      <RevenueChart financials={financials} />
      {latest.operatingProfit !== null && (
        <div className="pt-2">
          <DataRow
            label="영업이익"
            labelSub="본업으로 번 돈"
            value={formatKrw(latest.operatingProfit)}
            valueSub={profitChange?.text}
            valueSubTone={profitChange?.tone}
          />
        </div>
      )}
    </Card>
  );
}
