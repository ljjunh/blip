import "server-only";
import { getCompanyByStockCode } from "@blip/api";
import { db } from "@/shared/api/db";

// 종목 코드로 회사를 가져온다. 없으면 null
export function getCompany(stockCode: string) {
  return getCompanyByStockCode(db, stockCode);
}
