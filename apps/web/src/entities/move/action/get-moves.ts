import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listOwnershipFilings } from "@blip/api";
import { recentMoves } from "@blip/domain";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { Move } from "../model/move";
import { toFiling } from "./to-filing";

const RECENT_MONTHS = 3;

// 회사의 최근 3달 큰손 움직임을 최근 순서로 가져옴
export async function getMoves(corpCode: string): Promise<Move[]> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAG.ownership);

  const rows = await listOwnershipFilings(db, corpCode);
  return recentMoves(rows.map(toFiling), monthsAgo(RECENT_MONTHS));
}

// 오늘에서 n달 전의 날짜(YYYY-MM-DD)
function monthsAgo(months: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  return date.toISOString().slice(0, 10);
}
