import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getOwnershipFiling } from "@blip/api";
import { filingDetail, isReportType } from "@blip/domain";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { CompanyFiling } from "../model/move";
import { toFiling } from "./to-filing";

// 공시 번호는 숫자 14자리
const RCEPT_NO = /^\d{14}$/;

// 공시 번호로 공시 한 건을 가져온다. 번호 모양이 다르거나 그런 공시가 없으면 null
export async function getFiling(
  rceptNo: string
): Promise<CompanyFiling | null> {
  if (!RCEPT_NO.test(rceptNo)) {
    return null;
  }
  return findFiling(rceptNo);
}

async function findFiling(rceptNo: string): Promise<CompanyFiling | null> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAG.ownership);

  const row = await getOwnershipFiling(db, rceptNo);
  if (!row || !isReportType(row.report_type)) {
    return null;
  }

  return {
    ...filingDetail({
      ...toFiling(row),
      reportType: row.report_type,
      shares: row.shares,
      sharesChange: row.shares_change,
      reason: row.reason,
    }),
    companyName: row.companies.name,
    stockCode: row.companies.stock_code,
  };
}
