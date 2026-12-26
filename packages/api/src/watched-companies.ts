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

// 기기가 알림을 켠 회사가 하나라도 있는지
export async function hasWatchedCompany(
  db: DbClient,
  deviceId: string
): Promise<boolean> {
  const { data, error } = await db
    .from("watched_companies")
    .select("corp_code")
    .eq("device_id", deviceId)
    .limit(1);

  if (error) {
    throw new Error(`watched_companies 조회 실패: ${error.message}`);
  }
  return data.length > 0;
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

// 기기가 알림을 켠 회사를 최근에 켠 순서로 가져온다
export async function listWatchedCompanies(db: DbClient, deviceId: string) {
  const { data, error } = await db
    .from("watched_companies")
    .select("created_at, companies!inner(corp_code, stock_code, name)")
    .eq("device_id", deviceId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`watched_companies 조회 실패: ${error.message}`);
  }
  return data;
}

// 이 회사들 가운데 하나라도 알림을 켰고 push token이 있는 기기를 회사와 짝지어 가져온다
export async function listPushTargets(db: DbClient, corpCodes: string[]) {
  if (corpCodes.length === 0) {
    return [];
  }

  const { data, error } = await db
    .from("watched_companies")
    .select("corp_code, devices!inner(push_token)")
    .in("corp_code", corpCodes)
    .not("devices.push_token", "is", null);
  if (error) {
    throw new Error(`watched_companies 알림 대상 조회 실패: ${error.message}`);
  }
  return data;
}
