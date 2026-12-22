import { formatKrw, profitChange } from "@blip/domain";
import type { Tone } from "@blip/ui";
import type { YearlyFinancial } from "./financial";

type OperatingProfitChange = {
  text: string;
  tone: Tone;
};

export function operatingProfitChange(
  financials: YearlyFinancial[]
): OperatingProfitChange | null {
  const [latest, previous] = financials;
  if (!latest || !previous) {
    return null;
  }
  if (latest.operatingProfit === null || previous.operatingProfit === null) {
    return null;
  }
  if (latest.fiscalYear - previous.fiscalYear !== 1) {
    return null;
  }

  const change = profitChange(latest.operatingProfit, previous.operatingProfit);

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
