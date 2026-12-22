import { yearlyTrend } from "@blip/domain";
import type { Tone } from "@blip/ui";
import type { YearlyDividend } from "./dividend";

type DividendRow = {
  year: number;
  value: string;
  change?: { text: string; tone: Tone };
};

const REPORT_YEARS = 3;

function formatWon(amount: number): string {
  return `${amount.toLocaleString("ko-KR")}원`;
}

export function dividendHeadline(
  dividends: YearlyDividend[],
  latestYear?: number
): string {
  const latest = dividends[0];
  if (!latest) {
    return latestYear === undefined
      ? "최근 배당 기록이 없어요"
      : `최근 ${REPORT_YEARS}년 동안\n배당 기록이 없어요`;
  }
  if (latestYear !== undefined && latest.fiscalYear < latestYear) {
    return `${latest.fiscalYear}년 이후로\n배당 기록이 없어요`;
  }

  const trend = yearlyTrend(
    dividends.map((dividend) => ({
      year: dividend.fiscalYear,
      value: dividend.perShare,
    }))
  );
  if (!trend) {
    return "배당을 주고 있어요";
  }

  const verb = trend.direction === "up" ? "늘렸어요" : "줄였어요";
  return trend.years >= 2
    ? `${trend.years}년 연속 배당을 ${verb}`
    : `배당을 ${verb}`;
}

export function dividendEmptyNote(
  dividends: YearlyDividend[],
  latestYear?: number
): string | null {
  if (dividends.length > 0 || latestYear === undefined) {
    return null;
  }
  const firstYear = latestYear - REPORT_YEARS + 1;
  return `${firstYear}년부터 ${latestYear}년까지 사업보고서 기준이에요.`;
}

export function dividendRows(dividends: YearlyDividend[]): DividendRow[] {
  return dividends.map((dividend, index) => {
    const row: DividendRow = {
      year: dividend.fiscalYear,
      value: dividend.perShare === null ? "-" : formatWon(dividend.perShare),
    };

    const previous = dividends[index + 1];
    if (
      !previous ||
      dividend.perShare === null ||
      previous.perShare === null ||
      dividend.fiscalYear - previous.fiscalYear !== 1
    ) {
      return row;
    }

    const diff = dividend.perShare - previous.perShare;
    if (diff > 0) {
      row.change = { text: `${formatWon(diff)} 늘었어요`, tone: "up" };
    }
    if (diff < 0) {
      row.change = { text: `${formatWon(-diff)} 줄었어요`, tone: "down" };
    }
    return row;
  });
}
