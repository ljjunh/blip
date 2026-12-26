"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import {
  deleteDevice,
  ensureDevice,
  hasWatchedCompany,
  registerPushToken,
  unwatchCompany,
  watchCompany,
} from "@blip/api";
import { getCompany } from "@/entities/company";
import { db } from "@/shared/api/db";
import { DEVICE_COOKIE, readDeviceId } from "@/shared/api/device-id";

const STOCK_CODE_PATTERN = /^[0-9A-Z]{6}$/;
const PUSH_TOKEN_PATTERN = /^Expo(nent)?PushToken\[[\w-]+\]$/;

// 브라우저가 허용하는 cookie 수명의 상한 400일
const COOKIE_MAX_AGE = 60 * 60 * 24 * 400;

// 이 기기에서 회사의 알림을 켠다. 앱에서 부를때는 푸시토큰이 같이 온다
export async function subscribe(
  stockCode: unknown,
  pushToken?: unknown
): Promise<void> {
  const company = await findCompany(stockCode);
  const token = parsePushToken(pushToken);
  const deviceId = (await readDeviceId()) ?? crypto.randomUUID();

  await ensureDevice(db, deviceId);
  if (token) {
    await registerPushToken(db, deviceId, token);
  }
  await watchCompany(db, deviceId, company.corpCode);

  (await cookies()).set(DEVICE_COOKIE, deviceId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE,
  });
  refresh();
}

// 이 기기에서 회사의 알림을 끈다. 켜 둔 회사가 하나도 남지 않으면 이 기기의 기록을 전부 지운다
export async function unsubscribe(stockCode: unknown): Promise<void> {
  const company = await findCompany(stockCode);
  const deviceId = await readDeviceId();

  if (deviceId) {
    await unwatchCompany(db, deviceId, company.corpCode);

    // 개인정보처리방침에 "알림을 모두 끄면 서버에 남는 정보가 없다"고 적었다.
    // 기기 식별값과 push token을 서버와 cookie에서 함께 지운다. 다시 켜면 새로 만들어진다
    if (!(await hasWatchedCompany(db, deviceId))) {
      await deleteDevice(db, deviceId);
      (await cookies()).delete(DEVICE_COOKIE);
    }
  }
  refresh();
}

// 인자는 누구든 보낼 수 있는 값이라 모양을 체크한 뒤 실제로 있는 회사인지 찾는다
async function findCompany(stockCode: unknown) {
  if (typeof stockCode !== "string" || !STOCK_CODE_PATTERN.test(stockCode)) {
    throw new Error("종목 코드가 올바르지 않습니다.");
  }
  const company = await getCompany(stockCode);
  if (!company) {
    throw new Error("없는 종목입니다.");
  }
  return company;
}

// 토큰이 없으면 null(브라우저에서 부른 경우), 있는데 모양이 다르면 거절
function parsePushToken(value: unknown): string | null {
  if (value === undefined || value === null) {
    return null;
  }
  if (typeof value !== "string" || !PUSH_TOKEN_PATTERN.test(value)) {
    throw new Error("push token이 올바르지 않습니다.");
  }
  return value;
}
