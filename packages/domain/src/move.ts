import { REPORT_MIN_RATIO } from "./ownership-filing";
import type { OwnershipFiling } from "./ownership-filing";

type MoveFiling = Pick<
  OwnershipFiling,
  "rceptNo" | "reporterName" | "receivedOn" | "ratio" | "ratioChange"
>;

type HistoryFiling = MoveFiling & Pick<OwnershipFiling, "reportType">;

type DetailFiling = HistoryFiling &
  Pick<OwnershipFiling, "shares" | "sharesChange" | "reason">;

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

// 공시 한 건에서 지분이 어떻게 됐는가. 움직임 네 가지에 "그대로"를 더한 것
export type FilingKind = MoveKind | "unchanged";

// 공시를 낸 쪽. 약식 보고(단순 투자)는 기관·외국인, 일반 보고(경영 참여)는 오너 쪽
export type InvestorGroup = "institution" | "owner";

// 공시 기록의 한 줄
export type FilingEntry = Omit<Move, "kind"> & {
  kind: FilingKind;
  group: InvestorGroup;
};

// 공시 한 건의 자세한 내용
export type FilingDetail = FilingEntry & {
  // 이 공시 바로 전의 지분(%). 새로 들어온 경우는 0
  previousRatio: number;
  shares: number;
  // 주식 수가 늘었으면 양수, 줄었으면 음수
  sharesChange: number;
  reason: string | null;
};

function moveKind(ratio: number, ratioChange: number): MoveKind {
  if (ratioChange > 0) {
    return ratioChange === ratio ? "entered" : "increased";
  }
  return ratio < REPORT_MIN_RATIO ? "exited" : "decreased";
}

// 최근 순서. 같은 날이면 공시 번호가 큰 것(나중에 올라온 것)이 먼저
function byRecent(a: MoveFiling, b: MoveFiling): number {
  return (
    b.receivedOn.localeCompare(a.receivedOn) ||
    b.rceptNo.localeCompare(a.rceptNo)
  );
}

// 종류를 뺀 나머지. 바뀐 크기는 방향과 상관없이 양수로 둔다
function entryBase(filing: MoveFiling) {
  return {
    rceptNo: filing.rceptNo,
    name: filing.reporterName,
    receivedOn: filing.receivedOn,
    ratioChange: Math.abs(filing.ratioChange),
    ratio: filing.ratio,
  };
}

/*
 * 공시 기록에서 since(YYYY-MM-DD) 이후의 움직임을 최근 순서로 돌려준다.
 * 비율이 그대로인 공시(담보 계약 변경, 증여 등)는 사고판 것이 아니라서 뺀다.
 */
export function recentMoves(filings: MoveFiling[], since: string): Move[] {
  return filings
    .filter((filing) => filing.receivedOn >= since && filing.ratioChange !== 0)
    .sort(byRecent)
    .map((filing) => ({
      ...entryBase(filing),
      kind: moveKind(filing.ratio, filing.ratioChange),
    }));
}

// 공시 기록 전체를 최근 순서로 돌려준다. 비율이 그대로인 공시도 넣는다
export function filingHistory(filings: HistoryFiling[]): FilingEntry[] {
  return [...filings].sort(byRecent).map(toEntry);
}

function toEntry(filing: HistoryFiling): FilingEntry {
  return {
    ...entryBase(filing),
    kind:
      filing.ratioChange === 0
        ? "unchanged"
        : moveKind(filing.ratio, filing.ratioChange),
    group: filing.reportType === "약식" ? "institution" : "owner",
  };
}

// 공시 한 건을 자세한 내용으로 바꾼다
export function filingDetail(filing: DetailFiling): FilingDetail {
  return {
    ...toEntry(filing),
    // 소수 계산의 오차(10.86 + 1.03 = 11.889999…)를 없앤다
    previousRatio: Math.round((filing.ratio - filing.ratioChange) * 100) / 100,
    shares: filing.shares,
    sharesChange: filing.sharesChange,
    reason: filing.reason,
  };
}

// 대량보유자가 변동을 새로 보고해야 하는 지분 변화(%p)
const MAJOR_CHANGE = 1;

/*
 * 움직임 가운데 지분이 1%p 이상 바뀐 것만 골라, 크게 바뀐 순서로 돌려준다.
 * 같은 크기면 공시 번호가 큰 것(나중에 올라온 것)이 먼저다.
 */
export function majorMoves<T extends Pick<Move, "rceptNo" | "ratioChange">>(
  moves: T[]
): T[] {
  return moves
    .filter((move) => move.ratioChange >= MAJOR_CHANGE)
    .sort(
      (a, b) =>
        b.ratioChange - a.ratioChange || b.rceptNo.localeCompare(a.rceptNo)
    );
}
