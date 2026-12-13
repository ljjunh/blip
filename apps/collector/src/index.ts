import { createDbClient, listListedCorpCodes } from "@blip/api";
import { collectCompanies } from "./jobs/companies";
import { collectDividends } from "./jobs/dividends";
import { collectFinancials } from "./jobs/financials";
import { collectMarkets } from "./jobs/markets";
import { collectOwnership } from "./jobs/ownership";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`환경 변수 ${name}이 없습니다.`);
  }
  return value;
}

// 재무와 배당은 작업 이름 뒤에 사업연도를 받는다.
function requireYear(): number {
  const year = Number(process.argv[3]);
  if (!Number.isInteger(year)) {
    throw new Error(`사업연도가 필요합니다. 예: start ${job} 2025`);
  }
  return year;
}

const JOBS = ["companies", "ownership", "markets", "financials", "dividends"];

const job = process.argv[2];
if (!job || !JOBS.includes(job)) {
  throw new Error(`작업 이름이 필요합니다: ${JOBS.join(", ")}`);
}

const dartKey = requireEnv("DART_KEY");
const db = createDbClient(
  requireEnv("SUPABASE_URL"),
  requireEnv("SUPABASE_SECRET_KEY")
);

// 다른 테이블이 모두 companies를 참조하므로 어떤 작업이든 회사 목록부터 넣는다.
const corps = await collectCompanies(db, dartKey);

let failureCount = 0;

if (job === "ownership") {
  const listedCorpCodes = new Set(await listListedCorpCodes(db));
  const listedCorps = corps.filter((corp) =>
    listedCorpCodes.has(corp.corpCode)
  );
  console.log(`상장된 회사 ${listedCorps.length}곳`);
  failureCount = await collectOwnership(db, dartKey, listedCorps);
} else if (job === "markets") {
  failureCount = await collectMarkets(db, dartKey, corps);
} else if (job === "financials") {
  const year = requireYear();
  await collectFinancials(db, dartKey, await listListedCorpCodes(db), year);
} else if (job === "dividends") {
  const year = requireYear();
  await collectDividends(db, dartKey, await listListedCorpCodes(db), year);
}

if (failureCount > 0) {
  process.exitCode = 1;
}
