import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listRecentDividends } from "@blip/api";
import { db } from "@/shared/api/db";
import type { YearlyDividend } from "../model/dividend";

export async function getDividends(
  corpCode: string
): Promise<YearlyDividend[]> {
  "use cache";
  cacheLife("days");
  cacheTag("dividend");

  const rows = await listRecentDividends(db, corpCode);
  return rows.map((row) => ({
    fiscalYear: row.fiscal_year,
    perShare: row.per_share,
  }));
}
