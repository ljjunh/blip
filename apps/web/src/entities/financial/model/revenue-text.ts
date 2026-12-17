import { formatKrw, yearlyTrend } from "@blip/domain";

type YearlyRevenue = { fiscal_year: number; revenue: number | null };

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

export function revenueChange(financials: YearlyRevenue[]): string | null {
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
    return "1년 전과 같아요";
  }
  const verb = diff > 0 ? "늘었어요" : "줄었어요";
  return `1년 전보다 ${formatKrw(Math.abs(diff))} ${verb}`;
}
