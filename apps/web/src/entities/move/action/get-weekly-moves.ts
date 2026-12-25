import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  getLatestOwnershipFilingDate,
  listOwnershipFilingsBetween,
} from "@blip/api";
import { filingHistory, isReportType, majorMoves } from "@blip/domain";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { WeeklyMoves } from "../model/move";
import { toFiling } from "./to-filing";
import { withCompany } from "./with-company";

const DAYS = 7;

// until(YYYY-MM-DD)까지의 7일 치 큰 움직임을 가져온다. until이 날짜가 아니면 가장 최근 공시일부터
export async function getWeeklyMoves(until: unknown): Promise<WeeklyMoves> {
  return findWeeklyMoves(isDay(until) ? until : null);
}

async function findWeeklyMoves(until: string | null): Promise<WeeklyMoves> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAG.ownership);

  const to = await getLatestOwnershipFilingDate(db, until ?? undefined);
  if (!to) {
    return { until, entries: [], olderUntil: null };
  }
  const from = addDays(to, -(DAYS - 1));

  const [rows, olderUntil] = await Promise.all([
    listOwnershipFilingsBetween(db, from, to),
    getLatestOwnershipFilingDate(db, addDays(from, -1)),
  ]);

  const entries = filingHistory(
    rows.flatMap((row) =>
      isReportType(row.report_type)
        ? [{ ...toFiling(row), reportType: row.report_type }]
        : []
    )
  );

  return {
    until,
    entries: withCompany(majorMoves(entries), rows),
    olderUntil,
  };
}

// 주소에서 오는 값이라 실제로 있는 날짜인지까지 본다
function isDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && toDay(date) === value;
}

function addDays(day: string, days: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return toDay(date);
}

function toDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
