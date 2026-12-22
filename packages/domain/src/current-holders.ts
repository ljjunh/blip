import { REPORT_MIN_RATIO } from "./ownership-filing";
import type { OwnershipFiling } from "./ownership-filing";

type HolderFiling = Pick<
  OwnershipFiling,
  "rceptNo" | "reporterName" | "receivedOn" | "ratio"
>;

// 5% 넘게 갖고 있다고 신고한 곳
export type Holder = {
  name: string;
  ratio: number;
  receivedOn: string;
};

/*
 * 공시 기록에서 지금의 대량보유자 목록을 만든다. 비율이 큰 순서로 돌려준다.
 * 비율은 특수관계인이나 공동보유자의 몫을 합친 값이라 보고자끼리 겹칠 수 있다. 그래서 더하지 않는다.
 */
export function currentHolders(filings: HolderFiling[]): Holder[] {
  const recentFirst = [...filings].sort(
    (a, b) =>
      b.receivedOn.localeCompare(a.receivedOn) ||
      b.rceptNo.localeCompare(a.rceptNo)
  );

  const seen = new Set<string>();
  const holders: Holder[] = [];

  for (const filing of recentFirst) {
    // 보고자마다 가장 최근 공시 하나만 본다
    if (seen.has(filing.reporterName)) continue;
    seen.add(filing.reporterName);

    // 5% 아래로 내려갔으면 더는 대량보유자가 아니다
    if (filing.ratio < REPORT_MIN_RATIO) continue;

    holders.push({
      name: filing.reporterName,
      ratio: filing.ratio,
      receivedOn: filing.receivedOn,
    });
  }

  return holders.sort((a, b) => b.ratio - a.ratio);
}
