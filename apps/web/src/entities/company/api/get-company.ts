import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getCompanyByStockCode } from "@blip/api";
import { db } from "@/shared/api/db";

// 종목 코드로 회사를 가져온다. 없으면 null
export async function getCompany(stockCode: string) {
  "use cache";
  // 회사 이름과 상장 시장은 매주 수집한다. 하루에 한 번만 다시 읽어도 충분
  cacheLife("days");
  cacheTag("company");
  return getCompanyByStockCode(db, stockCode);
}
