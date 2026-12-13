import { setTimeout as sleep } from "node:timers/promises";
import { upsertDividends } from "@blip/api";
import type { DbClient } from "@blip/api";
import { fetchDividends } from "../dart/dividends";
import { REQUEST_INTERVAL } from "./for-each-corp";

// 한 번의 요청에 넣는 회사 수. 재무 요청의 상한과 같게 맞춤
const BATCH_SIZE = 100;

// 회사 100곳씩 사업보고서 배당을 받아 넣음. 하나라도 실패하면 멈춤
export async function collectDividends(
  db: DbClient,
  dartKey: string,
  corpCodes: string[],
  year: number
): Promise<void> {
  const now = new Date().toISOString();
  let count = 0;

  for (let start = 0; start < corpCodes.length; start += BATCH_SIZE) {
    const batch = corpCodes.slice(start, start + BATCH_SIZE);
    const dividends = await fetchDividends(dartKey, batch, year);
    await upsertDividends(
      db,
      dividends.map((dividend) => ({
        corp_code: dividend.corpCode,
        fiscal_year: dividend.fiscalYear,
        per_share: dividend.perShare,
        yield_pct: dividend.yieldPct,
        payout_pct: dividend.payoutPct,
        updated_at: now,
      }))
    );
    count += dividends.length;
    console.log(
      `${start + batch.length} / ${corpCodes.length} 진행, 배당 ${count}건`
    );
    await sleep(REQUEST_INTERVAL);
  }
}
