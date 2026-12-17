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

// 회사 한 곳의 배당을 최근 연도부터 3년 치 읽는다. 배당하지 않은 해는 row가 없다
export async function listRecentDividends(db: DbClient, corpCode: string) {
  const { data, error } = await db
    .from("dividends")
    .select("fiscal_year, per_share, yield_pct, payout_pct")
    .eq("corp_code", corpCode)
    .order("fiscal_year", { ascending: false })
    .limit(3);
  if (error) {
    throw new Error(`dividends 조회 실패: ${error.message}`);
  }
  return data;
}
