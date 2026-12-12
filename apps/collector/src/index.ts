import { createDbClient, upsertCompanies } from "@blip/api";
import { fetchListedCorps } from "./dart/corp-codes";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`환경 변수 ${name}이 없습니다.`);
  }
  return value;
}

const db = createDbClient(
  requireEnv("SUPABASE_URL"),
  requireEnv("SUPABASE_SECRET_KEY")
);

const corps = await fetchListedCorps(requireEnv("DART_KEY"));
console.log(`DART 상장 회사 수: ${corps.length}`);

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

const { count, error } = await db
  .from("companies")
  .select("*", { count: "exact", head: true });

if (error) {
  throw new Error(`companies 조회 실패: ${error.message}`);
}

console.log(`companies row 수: ${count}`);
