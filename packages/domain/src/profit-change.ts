/** 이익이 1년 전과 비교해 어떻게 변했는지 음수는 적자 */
export type ProfitChange =
  | {
      kind:
        | "increased" // 흑자가 늘었다
        | "decreased" // 흑자가 줄었다
        | "loss-narrowed" // 적자가 줄었다
        | "loss-widened"; // 적자가 늘었다
      // 1년 전과의 차이
      amount: number;
    }
  | {
      kind:
        | "same" // 1년 전과 같다
        | "turned-to-profit" // 적자에서 흑자가 됐다
        | "turned-to-loss"; // 흑자에서 적자가 됐다
    };

/**
 * 이익이 1년 전과 비교해 어떻게 변했는지 가린다.
 * 두 값 모두 원 단위이고, 음수는 적자다. 0은 흑자로 본다.
 */
export function profitChange(
  latestProfit: number,
  previousProfit: number
): ProfitChange {
  if (latestProfit === previousProfit) {
    return { kind: "same" };
  }
  if (previousProfit < 0 && latestProfit >= 0) {
    return { kind: "turned-to-profit" };
  }
  if (previousProfit >= 0 && latestProfit < 0) {
    return { kind: "turned-to-loss" };
  }

  const amount = Math.abs(latestProfit - previousProfit);
  const improved = latestProfit > previousProfit;
  if (latestProfit < 0) {
    return { kind: improved ? "loss-narrowed" : "loss-widened", amount };
  }
  return { kind: improved ? "increased" : "decreased", amount };
}
