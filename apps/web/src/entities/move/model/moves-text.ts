import type { Tone } from "@blip/ui";
import type { FilingFilter } from "./filing-text";
import type { CompanyFilingEntry } from "./move";
import { formatDay, LATEST_NOTE, moveValue } from "./move-text";

type MoveDayRow = {
  rceptNo: string;
  name: string;
  companyName: string;
  change: string;
  tone: Tone;
  ratio: string;
};

type MoveDay = {
  key: string;
  label: string;
  rows: MoveDayRow[];
};

export const MOVES_TITLE = "큰손 움직임";

export const MOVES_NOTE = `지분이 1%p 이상 바뀐 공시만 모았어요.\n${LATEST_NOTE}`;

// 필터와 기준일을 주소로 바꾼다. 기본값은 주소에 넣지 않는다
export function movesHref(filter: FilingFilter, until: string | null): string {
  const params = new URLSearchParams();
  if (filter !== "all") {
    params.set("by", filter);
  }
  if (until) {
    params.set("until", until);
  }
  const query = params.toString();
  return query ? `/moves?${query}` : "/moves";
}

// 날짜별로 묶는다. 최근 날짜가 먼저이고, 하루 안에서는 받은 순서(크게 바뀐 순서)를 따른다
export function moveDays(entries: CompanyFilingEntry[]): MoveDay[] {
  const days = new Map<string, MoveDayRow[]>();

  for (const entry of entries) {
    const rows = days.get(entry.receivedOn) ?? [];
    rows.push({
      rceptNo: entry.rceptNo,
      name: entry.name,
      companyName: entry.companyName,
      ...moveValue(entry),
    });
    days.set(entry.receivedOn, rows);
  }

  return [...days]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, rows]) => ({
      key: day,
      label: `${formatDay(day)} · ${rows.length}곳`,
      rows,
    }));
}
