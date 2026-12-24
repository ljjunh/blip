import {
  addRecentStock,
  readRecentStocks,
  RECENT_STOCKS_KEY,
} from "@/entities/recent-stock";
import type { RecentStock } from "@/entities/recent-stock";

export function recordRecentStock(stock: RecentStock): void {
  const next = addRecentStock(readRecentStocks(), stock);
  try {
    window.localStorage.setItem(RECENT_STOCKS_KEY, JSON.stringify(next));
  } catch {
    // 저장소를 못 쓰는 환경에선 기록만 안 될 뿐 화면은 그대로 쓸 수 있음
  }
}
