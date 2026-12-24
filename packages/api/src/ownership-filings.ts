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
    .select(
      "rcept_no, reporter_name, received_on, report_type, ratio, ratio_change"
    )
    .eq("corp_code", corpCode)
    .order("received_on", { ascending: false });
  if (error) {
    throw new Error(`ownership_filings 조회 실패: ${error.message}`);
  }
  return data;
}

// 가장 최근에 공시가 들어온 날의 대량보유 공시를 회사와 함께 가져온다. 공시가 하나도 없으면 null
export async function listLatestDayOwnershipFilings(db: DbClient) {
  const { data: latest, error: latestError } = await db
    .from("ownership_filings")
    .select("received_on")
    .order("received_on", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (latestError) {
    throw new Error(
      `ownership_filings 최근 날짜 조회 실패: ${latestError.message}`
    );
  }
  if (!latest) {
    return null;
  }

  const { data, error } = await db
    .from("ownership_filings")
    .select(
      "rcept_no, reporter_name, received_on, ratio, ratio_change, companies!inner(name, stock_code)"
    )
    .eq("received_on", latest.received_on);
  if (error) {
    throw new Error(`ownership_filings 조회 실패: ${error.message}`);
  }
  return { receivedOn: latest.received_on, filings: data };
}

// 공시 번호로 대량보유 공시 한 건을 회사와 함께 가져온다. 없으면 null
export async function getOwnershipFiling(db: DbClient, rceptNo: string) {
  const { data, error } = await db
    .from("ownership_filings")
    .select(
      "rcept_no, reporter_name, received_on, report_type, shares, shares_change, ratio, ratio_change, reason, companies!inner(name, stock_code)"
    )
    .eq("rcept_no", rceptNo)
    .maybeSingle();
  if (error) {
    throw new Error(`ownership_filings 조회 실패: ${error.message}`);
  }
  return data;
}
