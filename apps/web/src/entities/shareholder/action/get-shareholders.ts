import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listOwnershipFilings } from "@blip/api";
import { currentHolders } from "@blip/domain";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { Shareholder } from "../model/shareholder";

// 회사의 현재 대량보유자를 비율이 큰 순서로 가져온다
export async function getShareholders(
  corpCode: string
): Promise<Shareholder[]> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAG.ownership);

  const rows = await listOwnershipFilings(db, corpCode);
  return currentHolders(
    rows.map((row) => ({
      rceptNo: row.rcept_no,
      reporterName: row.reporter_name,
      receivedOn: row.received_on,
      ratio: row.ratio,
    }))
  );
}
