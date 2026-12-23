import "server-only";
import { cookies } from "next/headers";

export const DEVICE_COOKIE = "blip_device";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// cookie에 담긴 기기 id. 없거나 UUID 모양이 아니면 null
export async function readDeviceId(): Promise<string | null> {
  const value = (await cookies()).get(DEVICE_COOKIE)?.value;
  return value && UUID_PATTERN.test(value) ? value : null;
}
