import { formatKrw, yearlyTrend } from "@blip/domain";

export type YearlyRevenue = { fiscal_year: number; revenue: number | null };

type RevenueChange = {
  text: string;
  direction: "up" | "down" | "same";
};

export function revenueHeadline(financials: YearlyRevenue[]): string | null {
  const trend = yearlyTrend(
    financials.map((financial) => ({
      year: financial.fiscal_year,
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
  financials: YearlyRevenue[]
): RevenueChange | null {
  const [latest, previous] = financials;
  if (!latest || !previous) {
    return null;
  }
  if (latest.revenue === null || previous.revenue === null) {
    return null;
  }
  if (latest.fiscal_year - previous.fiscal_year !== 1) {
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
