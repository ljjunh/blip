import { formatKrw, yearlyTrend } from "@blip/domain";
import type { YearlyFinancial } from "./financial";

type RevenueChange = {
  text: string;
  direction: "up" | "down" | "same";
};

export function revenueHeadline(financials: YearlyFinancial[]): string | null {
  const trend = yearlyTrend(
    financials.map((financial) => ({
      year: financial.fiscalYear,
      value: financial.revenue,
    }))
  );
  if (!trend) {
    return null;
  }

  const verb = trend.direction === "up" ? "늘었어요" : "줄었어요";
  return trend.years >= 2
    ? `매출이 ${trend.years}년 연속 ${verb}`
    : `매출이 ${verb}`;
}

export function revenueChange(
  financials: YearlyFinancial[]
): RevenueChange | null {
  const [latest, previous] = financials;
  if (!latest || !previous) {
    return null;
  }
  if (latest.revenue === null || previous.revenue === null) {
    return null;
  }
  if (latest.fiscalYear - previous.fiscalYear !== 1) {
    return null;
  }

  const diff = latest.revenue - previous.revenue;
  if (diff === 0) {
    return { text: "1년 전과 같아요", direction: "same" };
  }
  if (diff > 0) {
    return { text: `1년 전보다 ${formatKrw(diff)} 늘었어요`, direction: "up" };
  }
  return { text: `1년 전보다 ${formatKrw(-diff)} 줄었어요`, direction: "down" };
}
