export type RecentStock = {
  stockCode: string;
  name: string;
};

const MAX_RECENT_STOCKS = 5;

export function addRecentStock(
  list: RecentStock[],
  stock: RecentStock
): RecentStock[] {
  return [
    stock,
    ...list.filter((item) => item.stockCode !== stock.stockCode),
  ].slice(0, MAX_RECENT_STOCKS);
}

export function parseRecentStocks(raw: string | null): RecentStock[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isRecentStock) : [];
  } catch {
    return [];
  }
}

function isRecentStock(value: unknown): value is RecentStock {
  return (
    typeof value === "object" &&
    value !== null &&
    "stockCode" in value &&
    typeof value.stockCode === "string" &&
    "name" in value &&
    typeof value.name === "string"
  );
}
