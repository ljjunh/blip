import {
  createDbClient,
  upsertCompanies,
  upsertOwnershipFilings,
} from "@blip/api";
import { fetchListedCorps } from "./dart/corp-codes";
import { fetchOwnershipFilings } from "./dart/ownership-filings";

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

// 2. 지분 공시 (지금은 삼성전자 한 곳만)
const SAMSUNG_ELECTRONICS = "00126380";
const filings = await fetchOwnershipFilings(dartKey, SAMSUNG_ELECTRONICS);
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
console.log(`삼성전자 지분 공시 ${filings.length}건 저장`);
