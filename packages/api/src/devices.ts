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
