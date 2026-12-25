import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { searchListedCompanies } from "@blip/api";
import { CACHE_TAG } from "@/shared/api/cache-tag";
import { db } from "@/shared/api/db";
import type { Company } from "../model/company";
import { toCompany } from "./to-company";
import { normalizeKeyword } from "../model/search-keyword";

// 검색어로 상장 회사를 찾는다. 검색어가 비어 있으면 빈 배열
export async function searchCompanies(keyword: string): Promise<Company[]> {
  // 주소에서 오는 값이라 다듬는다. 다듬은 결과가 cache의 key가 된다
  const normalized = normalizeKeyword(keyword);
  if (normalized === "") {
    return [];
  }
  return findCompanies(normalized);
}

async function findCompanies(keyword: string): Promise<Company[]> {
  "use cache";
  // 회사 이름과 상장 시장은 매주 수집한다. 하루에 한 번만 다시 읽어도 충분
  cacheLife("days");
  cacheTag(CACHE_TAG.company);

  const rows = await searchListedCompanies(db, keyword);
  return rows.map(toCompany);
}
