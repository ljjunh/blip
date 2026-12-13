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
