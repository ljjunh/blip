import type { DbClient } from "./client";
import type { Database } from "./database.types";

type FinancialInsert = Database["public"]["Tables"]["financials"]["Insert"];

// 재무를 넣는다. 같은 회사의 같은 연도가 이미 있으면 update
export async function upsertFinancials(
  db: DbClient,
  financials: FinancialInsert[]
): Promise<void> {
  if (financials.length === 0) {
    return;
  }

  const { error } = await db
    .from("financials")
    .upsert(financials, { onConflict: "corp_code,fiscal_year" });
  if (error) {
    throw new Error(`financials upsert 실패: ${error.message}`);
  }
}

// 회사 한 곳의 재무를 최근 연도부터 3년 치 읽는다
export async function listRecentFinancials(db: DbClient, corpCode: string) {
  const { data, error } = await db
    .from("financials")
    .select("fiscal_year, revenue, operating_profit")
    .eq("corp_code", corpCode)
    .order("fiscal_year", { ascending: false })
    .limit(3);
  if (error) {
    throw new Error(`financials 조회 실패: ${error.message}`);
  }
  return data;
}
