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

const SEARCH_LIMIT = 20;
// 종목 코드에 쓰이는 글자(숫자와 영문 대문자)로만 된 검색어
const CODE_LIKE = /^[0-9A-Z]{1,6}$/;

// 이름이나 종목 코드로 상장 회사를 찾는다. 앞부분이 일치하는 회사가 먼저 나온다
export async function searchListedCompanies(db: DbClient, keyword: string) {
  const listed = () =>
    db
      .from("companies")
      .select("corp_code, stock_code, name, market")
      .in("market", ["KOSPI", "KOSDAQ", "KONEX"]);
  // LIKE에서 뜻이 있는 글자(%, _, \)는 글자 그대로 찾도록 막는다
  const escaped = keyword.replace(/[\\%_]/g, "\\$&");

  // 1. 앞부분이 일치하는 회사
  // 영문자와 숫자뿐이면 종목 코드일 수도, 회사 이름일 수도 있다(SK, LG). 둘 다 찾는다
  const { data: starts, error: startsError } = await (CODE_LIKE.test(keyword)
    ? listed().or(`name.ilike.${keyword}%,stock_code.ilike.${keyword}%`)
    : listed().ilike("name", `${escaped}%`)
  )
    .order("name")
    .limit(SEARCH_LIMIT);
  if (startsError) {
    throw new Error(`companies 검색 실패: ${startsError.message}`);
  }
  if (starts.length >= SEARCH_LIMIT) {
    return starts;
  }

  // 2. 자리가 남으면 이름 중간에 들어 있는 회사로 채운다
  const { data: contains, error: containsError } = await listed()
    .ilike("name", `%${escaped}%`)
    .not("name", "ilike", `${escaped}%`)
    .order("name")
    .limit(SEARCH_LIMIT - starts.length);
  if (containsError) {
    throw new Error(`companies 검색 실패: ${containsError.message}`);
  }

  const found = new Set(starts.map((company) => company.corp_code));
  return [
    ...starts,
    ...contains.filter((company) => !found.has(company.corp_code)),
  ];
}
