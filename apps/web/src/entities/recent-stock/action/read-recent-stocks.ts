import { parseRecentStocks } from "../model/recent-stock";
import type { RecentStock } from "../model/recent-stock";

export const RECENT_STOCKS_KEY = "blip:recent-stocks";

let lastRaw: string | null = null;
let lastList: RecentStock[] = [];

export function readRecentStocks(): RecentStock[] {
  const raw = readRaw();
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastList = parseRecentStocks(raw);
  }
  return lastList;
}

export function subscribeRecentStocks(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

// 저장소를 못 쓰는 환경에서는 없는것으로 본다
function readRaw(): string | null {
  try {
    return window.localStorage.getItem(RECENT_STOCKS_KEY);
  } catch {
    return null;
  }
}
