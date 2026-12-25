import type { FilingDetail, FilingEntry, Move } from "@blip/domain";

export type {
  FilingDetail,
  FilingEntry,
  InvestorGroup,
  Move,
  MoveKind,
} from "@blip/domain";

// 어느 회사에서 일어난 움직임인지까지 아는 것
export type CompanyMove = Move & {
  companyName: string;
  stockCode: string;
};

// 가장 최근에 공시가 들어온 날과, 그날의 큰 움직임
export type LatestMoves = {
  receivedOn: string;
  moves: CompanyMove[];
};

// 어느 회사의 공시인지까지 아는 자세한 내용
export type CompanyFiling = FilingDetail & {
  companyName: string;
  stockCode: string;
};

// 회사와 그 회사의 가장 최근 공시. 공시가 없으면 null
export type CompanyLatestFiling = {
  stockCode: string;
  companyName: string;
  latest: FilingEntry | null;
};

// 어느 회사의 공시인지까지 아는 공시 기록
export type CompanyFilingEntry = FilingEntry & {
  companyName: string;
  stockCode: string;
};

// 7일치 큰 움직임
export type WeeklyMoves = {
  until: string | null;
  entries: CompanyFilingEntry[];
  olderUntil: string | null;
};
