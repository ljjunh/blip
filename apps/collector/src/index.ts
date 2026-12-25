import { createDbClient, listListedCorpCodes } from "@blip/api";
import { latestReportYear } from "@blip/domain";
import { collectCompanies } from "./jobs/companies";
import { collectDividends } from "./jobs/dividends";
import { collectFinancials } from "./jobs/financials";
import { collectMarkets } from "./jobs/markets";
import { notifyWatchers } from "./jobs/notify";
import { collectOwnership } from "./jobs/ownership";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`환경 변수 ${name}이 없습니다.`);
  }
  return value;
}

// 재무와 배당은 작업 이름 뒤에 사업연도를 받는다. 적지 않으면 가장 최근 사업연도를 쓴다.
function resolveYear(): number {
  const arg = process.argv[3];
  const year = arg === undefined ? latestReportYear(new Date()) : Number(arg);
  if (!Number.isInteger(year)) {
    throw new Error(`사업연도가 숫자가 아닙니다: ${arg}`);
  }
  console.log(`사업연도 ${year}`);
  return year;
}

// notify는 알림만 따로 보낸다. 뒤에 "이 시각 이후에 들어온 공시"의 시각을 받는다
function resolveSince(): string {
  const arg = process.argv[3];
  const time = arg === undefined ? Number.NaN : Date.parse(arg);
  if (Number.isNaN(time)) {
    throw new Error(`시각이 필요합니다. 예: 2026-12-24T00:00:00Z (받은 값: ${arg})`);
  }
  return new Date(time).toISOString();
}

const JOBS = [
  "companies",
  "ownership",
  "markets",
  "financials",
  "dividends",
  "notify",
];

const job = process.argv[2];
if (!job || !JOBS.includes(job)) {
  throw new Error(`작업 이름이 필요합니다: ${JOBS.join(", ")}`);
}

const dartKey = requireEnv("DART_KEY");
const db = createDbClient(
  requireEnv("SUPABASE_URL"),
  requireEnv("SUPABASE_SECRET_KEY")
);

// 이 시각 이후에 생긴 공시가 "이번에 새로 들어온 공시"다. 기계와 DB의 시계 차이를 1분 봐 준다
const startedAt = new Date(Date.now() - 60_000).toISOString();

if (job === "notify") {
  await notifyWatchers(db, resolveSince());
  process.exit(0);
}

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

  // 일부 회사가 실패해도 들어온 공시는 알린다. 알림이 실패하면 작업을 실패로 남긴다
  try {
    await notifyWatchers(db, startedAt);
  } catch (error) {
    console.error(
      `알림 실패: ${error instanceof Error ? error.message : String(error)}`
    );
    failureCount += 1;
  }
} else if (job === "markets") {
  failureCount = await collectMarkets(db, dartKey, corps);
} else if (job === "financials") {
  const year = resolveYear();
  await collectFinancials(db, dartKey, await listListedCorpCodes(db), year);
} else if (job === "dividends") {
  const year = resolveYear();
  await collectDividends(db, dartKey, await listListedCorpCodes(db), year);
}

if (failureCount > 0) {
  process.exitCode = 1;
}
