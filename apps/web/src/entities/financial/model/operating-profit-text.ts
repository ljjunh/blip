import { formatKrw, profitChange } from "@blip/domain";

export type YearlyOperatingProfit = {
  fiscal_year: number;
  operating_profit: number | null;
};

type OperatingProfitChange = {
  text: string;
  tone: "up" | "down" | "neutral";
};

export function operatingProfitChange(
  financials: YearlyOperatingProfit[]
): OperatingProfitChange | null {
  const [latest, previous] = financials;
  if (!latest || !previous) {
    return null;
  }
  if (latest.operating_profit === null || previous.operating_profit === null) {
    return null;
  }
  if (latest.fiscal_year - previous.fiscal_year !== 1) {
    return null;
  }

  const change = profitChange(
    latest.operating_profit,
    previous.operating_profit
  );

  switch (change.kind) {
    case "same":
      return { text: "1년 전과 같아요", tone: "neutral" };
    case "turned-to-profit":
      return { text: "흑자로 돌아섰어요", tone: "up" };
    case "turned-to-loss":
      return { text: "적자로 돌아섰어요", tone: "down" };
    case "increased":
      return { text: `${formatKrw(change.amount)} 늘었어요`, tone: "up" };
    case "decreased":
      return { text: `${formatKrw(change.amount)} 줄었어요`, tone: "down" };
    case "loss-narrowed":
      return {
        text: `적자가 ${formatKrw(change.amount)} 줄었어요`,
        tone: "up",
      };
    case "loss-widened":
      return {
        text: `적자가 ${formatKrw(change.amount)} 늘었어요`,
        tone: "down",
      };
  }
}
