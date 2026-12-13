import { upsertOwnershipFilings } from "@blip/api";
import type { DbClient } from "@blip/api";
import type { ListedCorp } from "../dart/corp-codes";
import { fetchOwnershipFilings } from "../dart/ownership-filings";
import { forEachCorp } from "./for-each-corp";

// 회사마다 대량보유 공시를 받아 넣고 실패한 회사 수를 돌려줌
export async function collectOwnership(
  db: DbClient,
  dartKey: string,
  corps: ListedCorp[]
): Promise<number> {
  let filingCount = 0;

  const failureCount = await forEachCorp(corps, async (corp) => {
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
  });

  console.log(`지분 공시 ${filingCount}건 받음`);
  return failureCount;
}
