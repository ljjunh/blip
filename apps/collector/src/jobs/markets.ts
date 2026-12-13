import { upsertCompanies } from "@blip/api";
import type { DbClient } from "@blip/api";
import type { Market } from "@blip/domain";
import { fetchMarket } from "../dart/company";
import type { ListedCorp } from "../dart/corp-codes";
import { forEachCorp } from "./for-each-corp";

// 회사마다 상장된 시장을 받아 companies.market을 채우고 실패한 회사 수를 돌려줌
export async function collectMarkets(
  db: DbClient,
  dartKey: string,
  corps: ListedCorp[]
): Promise<number> {
  const results: { corp: ListedCorp; market: Market }[] = [];

  const failureCount = await forEachCorp(corps, async (corp) => {
    results.push({ corp, market: await fetchMarket(dartKey, corp.corpCode) });
  });

  // 중간에 멈췄더라도 받은 만큼은 저장한다.
  await upsertCompanies(
    db,
    results.map(({ corp, market }) => ({
      corp_code: corp.corpCode,
      stock_code: corp.stockCode,
      name: corp.name,
      market,
    }))
  );

  for (const market of ["KOSPI", "KOSDAQ", "KONEX", "OTHER"]) {
    const count = results.filter((result) => result.market === market).length;
    console.log(`${market}: ${count}곳`);
  }
  return failureCount;
}
