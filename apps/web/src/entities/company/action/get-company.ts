import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getCompanyByStockCode } from "@blip/api";
import { isMarket } from "@blip/domain";
import { db } from "@/shared/api/db";
import type { Company } from "../model/company";

// 종목 코드로 회사를 가져온다. 없으면 null
export async function getCompany(stockCode: string): Promise<Company | null> {
  "use cache";
  // 회사 이름과 상장 시장은 매주 수집한다. 하루에 한 번만 다시 읽어도 충분
  cacheLife("days");
  cacheTag("company");

  const row = await getCompanyByStockCode(db, stockCode);
  if (!row) {
    return null;
  }
  return {
    corpCode: row.corp_code,
    stockCode: row.stock_code,
    name: row.name,
    market: row.market !== null && isMarket(row.market) ? row.market : null,
  };
}
