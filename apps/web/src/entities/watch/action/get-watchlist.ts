import "server-only";
import { listWatchedCompanies } from "@blip/api";
import { db } from "@/shared/api/db";
import { readDeviceId } from "@/shared/api/device-id";
import type { WatchedCompany } from "../model/watch";

// 이 기기가 알림을 켠 회사를 최근에 켠 순서로 가져온다. 기기 id가 아직 없으면 빈 목록
export async function getWatchlist(): Promise<WatchedCompany[]> {
  const deviceId = await readDeviceId();
  if (!deviceId) {
    return [];
  }

  const rows = await listWatchedCompanies(db, deviceId);
  return rows.map(({ companies }) => ({
    corpCode: companies.corp_code,
    stockCode: companies.stock_code,
    name: companies.name,
  }));
}
