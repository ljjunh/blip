import { formatKrwCompact } from "@blip/domain";
import type { YearlyFinancial } from "../model/financial";

const BAR_MAX_HEIGHT = 110;

type RevenueChartProps = {
  financials: YearlyFinancial[];
};

export function RevenueChart({ financials }: RevenueChartProps) {
  const years = financials
    .flatMap((financial) =>
      financial.revenue === null
        ? []
        : [{ year: financial.fiscalYear, revenue: financial.revenue }]
    )
    .sort((a, b) => a.year - b.year);
  if (years.length < 2) {
    return null;
  }

  const max = Math.max(...years.map((item) => item.revenue));
  const latestYear = years[years.length - 1]?.year;

  return (
    <ol className="flex items-end gap-3 rounded-lg bg-grey p-4">
      {years.map((item) => {
        const isLatest = item.year === latestYear;
        const textClass = isLatest
          ? "font-semibold text-primary"
          : "text-tertiary";
        const height = max > 0 ? Math.max(item.revenue / max, 0) : 0;

        return (
          <li
            key={item.year}
            className="flex min-w-0 flex-1 flex-col items-center gap-2"
          >
            <span className={`text-t7 ${textClass}`}>
              {formatKrwCompact(item.revenue)}
            </span>
            <div
              className={`w-full rounded-t-sm ${
                isLatest ? "bg-chart-base" : "bg-chart-base-muted"
              }`}
              style={{ height: Math.round(height * BAR_MAX_HEIGHT) }}
            />
            <span className={`text-t7 ${textClass}`}>{item.year}년</span>
          </li>
        );
      })}
    </ol>
  );
}
