import type { DbClient } from "./client";

// 기기가 이 회사의 알림을 켰는지
export async function isCompanyWatched(
  db: DbClient,
  deviceId: string,
  corpCode: string
): Promise<boolean> {
  const { data, error } = await db
    .from("watched_companies")
    .select("corp_code")
    .eq("device_id", deviceId)
    .eq("corp_code", corpCode)
    .maybeSingle();

  if (error) {
    throw new Error(`watched_companies 조회 실패: ${error.message}`);
  }
  return data !== null;
}

// 알림을 켠다. 이미 켜져 있으면 그대로 둔다
export async function watchCompany(
  db: DbClient,
  deviceId: string,
  corpCode: string
): Promise<void> {
  const { error } = await db
    .from("watched_companies")
    .upsert(
      { device_id: deviceId, corp_code: corpCode },
      { onConflict: "device_id,corp_code", ignoreDuplicates: true }
    );

  if (error) {
    throw new Error(`watched_companies upsert 실패: ${error.message}`);
  }
}

// 알림을 끈다. 켜져 있지 않아도 오류가 아니다
export async function unwatchCompany(
  db: DbClient,
  deviceId: string,
  corpCode: string
): Promise<void> {
  const { error } = await db
    .from("watched_companies")
    .delete()
    .eq("device_id", deviceId)
    .eq("corp_code", corpCode);

  if (error) {
    throw new Error(`watched_companies delete 실패: ${error.message}`);
  }
}

// 기기가 알림을 켠 회사를 최근에 켠 순서로 가져온다. 회사마다 가장 최근 대량보유 공시 한 건이 붙는다(없으면 빈 배열)
export async function listWatchedCompanies(db: DbClient, deviceId: string) {
  const filings = { referencedTable: "companies.ownership_filings" };

  const { data, error } = await db
    .from("watched_companies")
    .select(
      "created_at, companies!inner(corp_code, stock_code, name, market, ownership_filings(rcept_no, reporter_name, received_on, report_type, ratio, ratio_change))"
    )
    .eq("device_id", deviceId)
    .order("created_at", { ascending: false })
    .order("received_on", { ...filings, ascending: false })
    .order("rcept_no", { ...filings, ascending: false })
    .limit(1, filings);

  if (error) {
    throw new Error(`watched_companies 조회 실패: ${error.message}`);
  }
  return data;
}
