import type { DbClient } from "./client";
import type { Database } from "./database.types";

type CompanyInsert = Database["public"]["Tables"]["companies"]["Insert"];

const CHUNK_SIZE = 500;

/**
 * corp_code가 있으면 보낸 column만 update
 */
export async function upsertCompanies(
  db: DbClient,
  companies: CompanyInsert[]
): Promise<void> {
  for (let start = 0; start < companies.length; start += CHUNK_SIZE) {
    const chunk = companies.slice(start, start + CHUNK_SIZE);
    const { error } = await db
      .from("companies")
      .upsert(chunk, { onConflict: "corp_code" });

    if (error) {
      throw new Error(
        `companies upsert 실패 (${start}번째부터): ${error.message}`
      );
    }
  }
}

// Supabase API가 요청 하나에 돌려주는 row 상한
const PAGE_SIZE = 1000;

// 지금 상장되어 있는 회사의 corp_code를 모두 가져옴
export async function listListedCorpCodes(db: DbClient): Promise<string[]> {
  const corpCodes: string[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await db
      .from("companies")
      .select("corp_code")
      .in("market", ["KOSPI", "KOSDAQ", "KONEX"])
      .order("corp_code")
      .range(from, from + PAGE_SIZE - 1);

    if (error) {
      throw new Error(`companies 조회 실패: ${error.message}`);
    }

    corpCodes.push(...data.map((company) => company.corp_code));
    if (data.length < PAGE_SIZE) {
      return corpCodes;
    }
  }
}

// 종목 코드로 회사 한 곳을 찾음 없으면 null
export async function getCompanyByStockCode(db: DbClient, stockCode: string) {
  const { data, error } = await db
    .from("companies")
    .select("corp_code, stock_code, name, market")
    .eq("stock_code", stockCode)
    .maybeSingle();

  if (error) {
    throw new Error(`companies 조회 실패: ${error.message}`);
  }
  return data;
}
