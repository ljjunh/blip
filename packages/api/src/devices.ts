import type { DbClient } from "./client";

// 기기 row가 없으면 만든다. 있으면 그대로 둔다
export async function ensureDevice(db: DbClient, id: string): Promise<void> {
  const { error } = await db
    .from("devices")
    .upsert({ id }, { onConflict: "id", ignoreDuplicates: true });

  if (error) {
    throw new Error(`devices upsert 실패: ${error.message}`);
  }
}

// 기기에 push token을 붙인다. 같은 token이 다른 기기 row에 있으면 거기서는 지운다
export async function registerPushToken(
  db: DbClient,
  deviceId: string,
  pushToken: string
): Promise<void> {
  // cookie가 사라져 기기 id가 새로 만들어진 경우. 옛 row에 token이 남아 있으면 알림이 두 번 간다
  const { error: clearError } = await db
    .from("devices")
    .update({ push_token: null })
    .eq("push_token", pushToken)
    .neq("id", deviceId);
  if (clearError) {
    throw new Error(`devices push token 정리 실패: ${clearError.message}`);
  }

  const { error } = await db
    .from("devices")
    .update({ push_token: pushToken })
    .eq("id", deviceId);
  if (error) {
    throw new Error(`devices push token 저장 실패: ${error.message}`);
  }
}

// 기기 row를 지운다. 알림을 켠 회사 기록도 함께 지워진다
export async function deleteDevice(
  db: DbClient,
  deviceId: string
): Promise<void> {
  const { error } = await db.from("devices").delete().eq("id", deviceId);
  if (error) {
    throw new Error(`devices delete 실패: ${error.message}`);
  }
}
