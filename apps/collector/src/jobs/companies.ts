import { upsertCompanies } from "@blip/api";
import type { DbClient } from "@blip/api";
import { fetchCorps } from "../dart/corp-codes";
import type { Corp } from "../dart/corp-codes";

// DART의 회사 목록을 companies에 넣고, 그 목록을 돌려줌
export async function collectCompanies(
  db: DbClient,
  dartKey: string
): Promise<Corp[]> {
  const corps = await fetchCorps(dartKey);
  const now = new Date().toISOString();
  await upsertCompanies(
    db,
    corps.map((corp) => ({
      corp_code: corp.corpCode,
      stock_code: corp.stockCode,
      name: corp.name,
      updated_at: now,
    }))
  );
  console.log(`회사 ${corps.length}곳 저장`);
  return corps;
}
