import type { DbClient } from "./client";
import type { Database } from "./database.types";

type DividendInsert = Database["public"]["Tables"]["dividends"]["Insert"];

// 배당을 넣는다. 같은 회사의 같은 연도가 이미 있으면 update
export async function upsertDividends(
  db: DbClient,
  dividends: DividendInsert[]
): Promise<void> {
  if (dividends.length === 0) {
    return;
  }

  const { error } = await db
    .from("dividends")
    .upsert(dividends, { onConflict: "corp_code,fiscal_year" });
  if (error) {
    throw new Error(`dividends upsert 실패: ${error.message}`);
  }
}
