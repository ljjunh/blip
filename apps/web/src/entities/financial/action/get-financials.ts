import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listRecentFinancials } from "@blip/api";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { YearlyFinancial } from "../model/financial";

export async function getFinancials(
  corpCode: string
): Promise<YearlyFinancial[]> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAG.financial);
  const rows = await listRecentFinancials(db, corpCode);
  return rows.map((row) => ({
    fiscalYear: row.fiscal_year,
    revenue: row.revenue,
    operatingProfit: row.operating_profit,
  }));
}
