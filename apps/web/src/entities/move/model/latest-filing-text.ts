import type { CompanyLatestFiling } from "./move";
import { formatDay, moveValue } from "./move-text";

// DART가 최근 2년 치 공시만 준다
const NO_FILING = "최근 2년 동안 큰손 공시가 없어요";

export function latestFilingRows(items: CompanyLatestFiling[]) {
  return items.map(({ stockCode, companyName, latest }) => ({
    stockCode,
    title: companyName,
    subtitle: latest
      ? `${formatDay(latest.receivedOn)} · ${latest.name}`
      : NO_FILING,
    value: latest ? moveValue(latest) : null,
  }));
}
