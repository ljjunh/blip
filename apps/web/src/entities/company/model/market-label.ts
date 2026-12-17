const MARKET_LABEL: Record<string, string> = {
  KOSPI: "코스피",
  KOSDAQ: "코스닥",
  KONEX: "코넥스",
};

export function marketLabel(market: string | null) {
  if (!market) {
    return null;
  }
  return MARKET_LABEL[market] ?? null;
}
