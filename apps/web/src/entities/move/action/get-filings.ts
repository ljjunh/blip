import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listOwnershipFilings } from "@blip/api";
import { filingHistory, isReportType } from "@blip/domain";
import { db } from "@/shared/api/db";
import type { FilingEntry } from "../model/move";
import { toFiling } from "./to-filing";

// 큰손 공시 전체를 최근 순서로 가져온다.
export async function getFilings(corpCode: string): Promise<FilingEntry[]> {
  "use cache";
  cacheLife("days");
  cacheTag("ownership");

  const rows = await listOwnershipFilings(db, corpCode);
  return filingHistory(
    rows.flatMap((row) =>
      isReportType(row.report_type)
        ? [{ ...toFiling(row), reportType: row.report_type }]
        : []
    )
  );
}
