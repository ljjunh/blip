import { setTimeout as sleep } from "node:timers/promises";
import { upsertOwnershipFilings } from "@blip/api";
import type { DbClient } from "@blip/api";
import type { ListedCorp } from "../dart/corp-codes";
import { fetchOwnershipFilings } from "../dart/ownership-filings";

// DART 요청 사이 쉬는시간(ms)
const REQUEST_INTERVAL = 100;
// 연속 실패시 멈춤
const MAX_CONSECUTIVE_FAILURES = 10;

// 회사마다 대량보유 공시를 받아 넣고 실패한 회사 수를 돌려줌
export async function collectOwnership(
  db: DbClient,
  dartKey: string,
  corps: ListedCorp[]
): Promise<number> {
  const failures: string[] = [];
  let consecutiveFailures = 0;
  let filingCount = 0;

  for (const [index, corp] of corps.entries()) {
    try {
      const filings = await fetchOwnershipFilings(dartKey, corp.corpCode);
      await upsertOwnershipFilings(
        db,
        filings.map((filing) => ({
          rcept_no: filing.rceptNo,
          corp_code: filing.corpCode,
          reporter_name: filing.reporterName,
          received_on: filing.receivedOn,
          report_type: filing.reportType,
          shares: filing.shares,
          shares_change: filing.sharesChange,
          ratio: filing.ratio,
          ratio_change: filing.ratioChange,
          reason: filing.reason,
        }))
      );
      filingCount += filings.length;
      consecutiveFailures = 0;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      failures.push(`${corp.name} (${corp.corpCode}): ${message}`);
      consecutiveFailures += 1;
      if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
        console.error(
          `${MAX_CONSECUTIVE_FAILURES}곳이 연속으로 실패해 멈춥니다.`
        );
        break;
      }
    }

    if ((index + 1) % 200 === 0) {
      console.log(`${index + 1} / ${corps.length} 진행, 공시 ${filingCount}건`);
    }
    await sleep(REQUEST_INTERVAL);
  }

  console.log(`지분 공시 ${filingCount}건 받음, 실패 ${failures.length}곳`);
  for (const failure of failures) {
    console.error(`  ${failure}`);
  }
  return failures.length;
}
