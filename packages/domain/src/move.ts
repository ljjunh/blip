import { REPORT_MIN_RATIO } from "./ownership-filing";
import type { OwnershipFiling } from "./ownership-filing";

type MoveFiling = Pick<
  OwnershipFiling,
  "rceptNo" | "reporterName" | "receivedOn" | "ratio" | "ratioChange"
>;

// 새로 들어옴, 늘림, 줄임, 5% 아래로 내려감
export type MoveKind = "entered" | "increased" | "decreased" | "exited";

// 대량보유자가 지분을 바꾼 일 한 건
export type Move = {
  rceptNo: string;
  name: string;
  receivedOn: string;
  kind: MoveKind;
  ratioChange: number;
  ratio: number;
};

function moveKind(ratio: number, ratioChange: number): MoveKind {
  if (ratioChange > 0) {
    return ratioChange === ratio ? "entered" : "increased";
  }
  return ratio < REPORT_MIN_RATIO ? "exited" : "decreased";
}

/*
 * 공시 기록에서 since(YYYY-MM-DD) 이후의 움직임을 최근 순서로 돌려준다.
 * 비율이 그대로인 공시(담보 계약 변경, 증여 등)는 사고판 것이 아니라서 뺀다.
 */
export function recentMoves(filings: MoveFiling[], since: string): Move[] {
  return filings
    .filter((filing) => filing.receivedOn >= since && filing.ratioChange !== 0)
    .sort(
      (a, b) =>
        b.receivedOn.localeCompare(a.receivedOn) ||
        b.rceptNo.localeCompare(a.rceptNo)
    )
    .map((filing) => ({
      rceptNo: filing.rceptNo,
      name: filing.reporterName,
      receivedOn: filing.receivedOn,
      kind: moveKind(filing.ratio, filing.ratioChange),
      ratioChange: Math.abs(filing.ratioChange),
      ratio: filing.ratio,
    }));
}
