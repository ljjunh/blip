import "server-only";
import { isCompanyWatched } from "@blip/api";
import { db } from "@/shared/api/db";
import { readDeviceId } from "@/shared/api/device-id";

// 이 기기가 회사의 알림을 켰는지. 기기 Id가 아직 없으면 켠 적 없음
export async function getWatch(corpCode: string): Promise<boolean> {
  const deviceId = await readDeviceId();
  if (!deviceId) {
    return false;
  }
  return isCompanyWatched(db, deviceId, corpCode);
}
