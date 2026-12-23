import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listOwnershipFilings } from "@blip/api";
import { recentMoves } from "@blip/domain";
import { db } from "@/shared/api/db";
import type { Move } from "../model/move";

const RECENT_MONTHS = 3;

// 회사의 최근 3달 큰손 움직임을 최근 순서로 가져옴
export async function getMoves(corpCode: string): Promise<Move[]> {
  "use cache";
  cacheLife("days");
  cacheTag("ownership");

  const rows = await listOwnershipFilings(db, corpCode);
  return recentMoves(
    rows.map((row) => ({
      rceptNo: row.rcept_no,
      reporterName: row.reporter_name,
      receivedOn: row.received_on,
      ratio: row.ratio,
      ratioChange: row.ratio_change,
    })),
    monthsAgo(RECENT_MONTHS)
  );
}

// 오늘에서 n달 전의 날짜(YYYY-MM-DD)
function monthsAgo(months: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  return date.toISOString().slice(0, 10);
}
