import { setTimeout as sleep } from "node:timers/promises";
import {
  createDbClient,
  upsertCompanies,
  upsertOwnershipFilings,
} from "@blip/api";
import { fetchListedCorps } from "./dart/corp-codes";
import { fetchOwnershipFilings } from "./dart/ownership-filings";

// DART 요청 사이에 쉬는 시간(ms)
const REQUEST_INTERVAL = 100;
// 연속 10번 실패 시 스탑
const MAX_CONSECUTIVE_FAILURES = 10;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`환경 변수 ${name}이 없습니다.`);
  }
  return value;
}

const dartKey = requireEnv("DART_KEY");
const db = createDbClient(
  requireEnv("SUPABASE_URL"),
  requireEnv("SUPABASE_SECRET_KEY")
);

const corps = await fetchListedCorps(dartKey);
const now = new Date().toISOString();
await upsertCompanies(
  db,
  corps.map((corp) => ({
    corp_code: corp.corpCode,
    stock_code: corp.stockCode,
    name: corp.name,
    updated_at: now,
  }))
);
console.log(`회사 ${corps.length}곳 저장`);

// 2. 지분 공시
const targets = corps;
const failures: string[] = [];
let consecutiveFailures = 0;
let filingCount = 0;

for (const [index, corp] of targets.entries()) {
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
    console.log(`${index + 1} / ${targets.length} 진행, 공시 ${filingCount}건`);
  }
  await sleep(REQUEST_INTERVAL);
}

console.log(`지분 공시 ${filingCount}건 받음, 실패 ${failures.length}곳`);
for (const failure of failures) {
  console.error(`  ${failure}`);
}

// 3. 받은 건수와 DB의 row 수 비교
const { count, error } = await db
  .from("ownership_filings")
  .select("*", { count: "exact", head: true });
if (error) {
  throw new Error(`ownership_filings 조회 실패: ${error.message}`);
}
console.log(`ownership_filings row 수: ${count}`);

if (failures.length > 0) {
  process.exitCode = 1;
}
