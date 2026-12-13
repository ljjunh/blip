import { setTimeout as sleep } from "node:timers/promises";
import { upsertFinancials } from "@blip/api";
import type { DbClient } from "@blip/api";
import { fetchFinancials } from "../dart/financials";
import { REQUEST_INTERVAL } from "./for-each-corp";

// DART가 한 번의 요청에 받아 주는 회사 수의 상한
const BATCH_SIZE = 100;

// 회사 100곳씩 사업보고서 재무를 받아 넣음 하나라도 실패하면 멈춤
export async function collectFinancials(
  db: DbClient,
  dartKey: string,
  corpCodes: string[],
  year: number
): Promise<void> {
  const now = new Date().toISOString();
  let count = 0;

  for (let start = 0; start < corpCodes.length; start += BATCH_SIZE) {
    const batch = corpCodes.slice(start, start + BATCH_SIZE);
    const financials = await fetchFinancials(dartKey, batch, year);
    await upsertFinancials(
      db,
      financials.map((financial) => ({
        corp_code: financial.corpCode,
        fiscal_year: financial.fiscalYear,
        is_consolidated: financial.isConsolidated,
        revenue: financial.revenue,
        operating_profit: financial.operatingProfit,
        net_income: financial.netIncome,
        total_assets: financial.totalAssets,
        total_liabilities: financial.totalLiabilities,
        total_equity: financial.totalEquity,
        updated_at: now,
      }))
    );
    count += financials.length;
    console.log(
      `${start + batch.length} / ${corpCodes.length} 진행, 재무 ${count}건`
    );
    await sleep(REQUEST_INTERVAL);
  }
}
