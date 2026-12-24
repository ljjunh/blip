"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { StockChip } from "@blip/ui";
import {
  readRecentStocks,
  subscribeRecentStocks,
} from "../action/read-recent-stocks";
import type { RecentStock } from "../model/recent-stock";

// 서버는 브라우저의 저장소를 못 읽는다. 서버에서 그릴 때는 빈 목록으로 본다
const EMPTY: RecentStock[] = [];
const readOnServer = () => EMPTY;

export function RecentStocks() {
  const stocks = useSyncExternalStore(
    subscribeRecentStocks,
    readRecentStocks,
    readOnServer
  );

  if (stocks.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-2">
      <h2 className="px-1 text-t7 font-medium text-secondary">최근 본 종목</h2>
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {stocks.map((stock) => (
          <li key={stock.stockCode} className="shrink-0">
            <Link href={`/stocks/${stock.stockCode}`} className="block">
              <StockChip name={stock.name} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
