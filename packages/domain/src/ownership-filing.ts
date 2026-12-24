import { parseDartDate } from "./dart-date";
import { parseDartNumber } from "./dart-number";

// 대량보유 보고의 종류. 일반은 경영 참여 목적, 약식은 단순 투자 목적
export type ReportType = "일반" | "약식";

// 대량보유 보고 의무가 생기는 비율(%)
export const REPORT_MIN_RATIO = 5;

// DART 대량보유 공시(majorstock) 응답의 항목 하나
export type RawOwnershipFiling = {
  rcept_no: string;
  rcept_dt: string;
  corp_code: string;
  report_tp: string;
  repror: string;
  stkqy: string;
  stkqy_irds: string;
  stkrt: string;
  stkrt_irds: string;
  report_resn: string;
};

// 대량 보유 공시 한 건
export type OwnershipFiling = {
  rceptNo: string;
  corpCode: string;
  reporterName: string;
  receivedOn: string;
  reportType: ReportType;
  shares: number;
  sharesChange: number;
  ratio: number;
  ratioChange: number;
  reason: string | null;
};

// DB에서 읽은 문자열이 보고 종류인지 확인
export function isReportType(value: string): value is ReportType {
  return value === "일반" || value === "약식";
}

function parseReportType(value: string): ReportType {
  if (isReportType(value)) {
    return value;
  }
  throw new Error(`모르는 보고 종류입니다: ${value}`);
}

function requireNumber(value: string, field: string): number {
  const parsed = parseDartNumber(value);
  if (parsed === null) {
    throw new Error(`${field} 값이 비어 있습니다.`);
  }
  return parsed;
}

// DART 응답의 항목 하나를 대량보유 공시로 바꿈
export function parseOwnershipFiling(raw: RawOwnershipFiling): OwnershipFiling {
  return {
    rceptNo: raw.rcept_no,
    corpCode: raw.corp_code,
    reporterName: raw.repror.trim(),
    receivedOn: parseDartDate(raw.rcept_dt),
    reportType: parseReportType(raw.report_tp),
    shares: requireNumber(raw.stkqy, "stkqy"),
    sharesChange: requireNumber(raw.stkqy_irds, "stkqy_irds"),
    ratio: requireNumber(raw.stkrt, "stkrt"),
    ratioChange: requireNumber(raw.stkrt_irds, "stkrt_irds"),
    reason: raw.report_resn.trim() || null,
  };
}
