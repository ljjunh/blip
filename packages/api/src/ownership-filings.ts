import type { DbClient } from "./client";
import type { Database } from "./database.types";

type OwnershipFilingInsert =
  Database["public"]["Tables"]["ownership_filings"]["Insert"];

// 대량보유 공시 넣기. rcept_no가 이미 있으면 update
export async function upsertOwnershipFilings(
  db: DbClient,
  filings: OwnershipFilingInsert[]
): Promise<void> {
  if (filings.length === 0) {
    return;
  }

  // ownership_filings.reporter_name이 FK로 참조해서 이름이 먼저 있어야함
  const rawNames = [...new Set(filings.map((filing) => filing.reporter_name))];
  const { error: aliasError } = await db
    .from("investor_aliases")
    .upsert(rawNames.map((rawName) => ({ raw_name: rawName })));
  if (aliasError) {
    throw new Error(`investor_aliases upsert 실패: ${aliasError.message}`);
  }

  const { error } = await db
    .from("ownership_filings")
    .upsert(filings, { onConflict: "rcept_no" });

  if (error) {
    throw new Error(`ownership_filings upsert 실패: ${error.message}`);
  }
}

export async function listOwnershipFilings(db: DbClient, corpCode: string) {
  const { data, error } = await db
    .from("ownership_filings")
    .select("rcept_no, reporter_name, received_on, ratio, ratio_change")
    .eq("corp_code", corpCode)
    .order("received_on", { ascending: false });
  if (error) {
    throw new Error(`ownership_filings 조회 실패: ${error.message}`);
  }
  return data;
}
