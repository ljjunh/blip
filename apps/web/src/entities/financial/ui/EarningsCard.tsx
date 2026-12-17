import { formatKrw } from "@blip/domain";
import { Card, SectionHeader } from "@blip/ui";
import {
  revenueChange,
  revenueHeadline,
  type YearlyRevenue,
} from "../model/revenue-text";
import { RevenueChart } from "./RevenueChart";

const CHANGE_CLASS = {
  up: "text-up",
  down: "text-down",
  same: "text-secondary",
} as const;

type EarningsCardProps = {
  financials: YearlyRevenue[];
};

export function EarningsCard({ financials }: EarningsCardProps) {
  const latest = financials[0];
  if (!latest || latest.revenue === null) {
    return null;
  }

  const change = revenueChange(financials);

  return (
    <Card>
      <SectionHeader
        eyebrow="돈을 벌고 있나요?"
        title={revenueHeadline(financials) ?? "최근 매출이에요"}
      />
      <div className="flex flex-col pb-4">
        <p className="text-t7 font-medium text-secondary">
          {latest.fiscal_year}년 매출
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
    </Card>
  );
}
