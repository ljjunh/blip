import type { Tone } from "@blip/ui";
import type { FilingEntry, InvestorGroup } from "./move";
import { formatDay, moveValue } from "./move-text";

export type FilingFilter = "all" | InvestorGroup;

type FilingFilterChip = {
  filter: FilingFilter;
  label: string;
  selected: boolean;
};

type FilingRow = {
  rceptNo: string;
  name: string;
  caption: string;
  change: string;
  tone: Tone;
  ratio: string;
};

type FilingMonth = {
  key: string;
  label: string;
  rows: FilingRow[];
};

const FILTERS: FilingFilter[] = ["all", "institution", "owner"];

const FILTER_LABEL: Record<FilingFilter, string> = {
  all: "전체",
  institution: "기관·외국인",
  owner: "오너 쪽",
};

export const FILINGS_NOTE =
  "최근 2년 동안 올라온 공시예요. 오너 쪽 공시는 주식 담보 대출처럼 사고판 것이 아닌 내용도 많아요.";

export const FILINGS_EMPTY_TITLE = "최근 2년 동안 올라온\n큰손 공시가 없어요";

export const FILINGS_EMPTY_DESCRIPTION =
  "지분을 5% 넘게 가진 곳이 생기거나\n지분을 바꾸면 여기에 올라와요.";

export function filingsTitle(companyName: string): string {
  return `${companyName} 큰손 공시`;
}

export function filingsLinkLabel(count: number): string {
  return `최근 2년 공시 ${count}건 모두 보기`;
}

// 주소의 by 값을 필터로 바꾼다. 모르는 값이거나 그 묶음에 공시가 없으면 전체
export function resolveFilingFilter(
  entries: FilingEntry[],
  value: unknown
): FilingFilter {
  const filter = value === "institution" || value === "owner" ? value : "all";
  return filterFilings(entries, filter).length > 0 ? filter : "all";
}

export function filterFilings<T extends FilingEntry>(
  entries: T[],
  filter: FilingFilter
): T[] {
  return filter === "all"
    ? entries
    : entries.filter((entry) => entry.group === filter);
}

// "전체 27", "기관·외국인 17", "오너 쪽 10". 공시가 없는 묶음은 뺀다
export function filingFilterChips(
  entries: FilingEntry[],
  current: FilingFilter
): FilingFilterChip[] {
  return FILTERS.map((filter) => ({
    filter,
    count: filterFilings(entries, filter).length,
  }))
    .filter(({ filter, count }) => filter === "all" || count > 0)
    .map(({ filter, count }) => ({
      filter,
      label: `${FILTER_LABEL[filter]} ${count}`,
      selected: filter === current,
    }));
}

// 월별로 묶는다. 받은 순서(최근 순서)를 그대로 따른다
export function filingMonths(entries: FilingEntry[]): FilingMonth[] {
  const months: FilingMonth[] = [];

  for (const entry of entries) {
    const key = entry.receivedOn.slice(0, 7);
    const row = {
      rceptNo: entry.rceptNo,
      name: entry.name,
      caption: `${formatDay(entry.receivedOn)} · ${FILTER_LABEL[entry.group]}`,
      ...moveValue(entry),
    };

    const last = months.at(-1);
    if (last?.key === key) {
      last.rows.push(row);
    } else {
      months.push({ key, label: monthLabel(key), rows: [row] });
    }
  }

  return months;
}

// "2026-10" → "2026년 10월"
function monthLabel(key: string): string {
  return `${Number(key.slice(0, 4))}년 ${Number(key.slice(5, 7))}월`;
}
