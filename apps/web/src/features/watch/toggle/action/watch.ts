"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { ensureDevice, unwatchCompany, watchCompany } from "@blip/api";
import { getCompany } from "@/entities/company";
import { db } from "@/shared/api/db";
import { DEVICE_COOKIE, readDeviceId } from "@/shared/api/device-id";

const STOCK_CODE_PATTERN = /^[0-9A-Z]{6}$/;

// 브라우저가 허용하는 cookie 수명의 상한 400일
const COOKIE_MAX_AGE = 60 * 60 * 24 * 400;

// 이 기기에서 회사의 알림을 켠다
export async function subscribe(stockCode: unknown): Promise<void> {
  const company = await findCompany(stockCode);
  const deviceId = (await readDeviceId()) ?? crypto.randomUUID();

  await ensureDevice(db, deviceId);
  await watchCompany(db, deviceId, company.corpCode);

  (await cookies()).set(DEVICE_COOKIE, deviceId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE,
  });
  refresh();
}

// 이 기기에서 회사의 알림을 끈다
export async function unsubscribe(stockCode: unknown): Promise<void> {
  const company = await findCompany(stockCode);
  const deviceId = await readDeviceId();

  if (deviceId) {
    await unwatchCompany(db, deviceId, company.corpCode);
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
