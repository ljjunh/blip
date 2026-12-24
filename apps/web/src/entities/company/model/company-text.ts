import type { Company } from "./company";
import { marketLabel } from "./market-label";
import { normalizeKeyword } from "./search-keyword";

export function stockCaption({
  stockCode,
  market,
}: Pick<Company, "stockCode" | "market">): string {
  const label = marketLabel(market);
  return label ? `${stockCode} · ${label}` : stockCode;
}

export const SEARCH_PLACEHOLDER = "종목 이름이나 코드로 찾기";

export function searchCountLabel(companies: Company[]): string {
  return `종목 ${companies.length}개`;
}

export function searchEmptyTitle(keyword: string): string {
  return `'${normalizeKeyword(keyword)}'에 맞는 종목을 찾지 못했어요`;
}

export const SEARCH_EMPTY_DESCRIPTION =
  "이름의 앞 두 글자나 종목코드 6자리로\n다시 찾아볼 수 있어요.";
