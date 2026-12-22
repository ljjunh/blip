import type { Market } from "@blip/domain";

// OTHER는 어느 시장에도 없는 경우라 보여 줄 이름이 없다
const MARKET_LABEL: Record<Market, string | null> = {
  KOSPI: "코스피",
  KOSDAQ: "코스닥",
  KONEX: "코넥스",
  OTHER: null,
};

export function marketLabel(market: Market | null) {
  if (!market) {
    return null;
  }
  return MARKET_LABEL[market];
}
