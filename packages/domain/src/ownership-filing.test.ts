import { describe, expect, it } from "vitest";
import { parseOwnershipFiling } from "./ownership-filing";
import type { RawOwnershipFiling } from "./ownership-filing";

// DART가 실제로 돌려준 값 (삼성전자, 2024-12-20)
const raw: RawOwnershipFiling = {
  rcept_no: "20241220000709",
  rcept_dt: "2024-12-20",
  corp_code: "00126380",
  report_tp: "일반",
  repror: "삼성물산",
  stkqy: "1,198,119,017",
  stkqy_irds: "-91,303",
  stkrt: "20.07",
  stkrt_irds: "-0.00",
  report_resn: "- 보유주식수 변동\n- 보유주식등에 관한 계약의 변경",
};

describe("parseOwnershipFiling", () => {
  it("DART 응답을 대량보유 공시로 바꾼다", () => {
    expect(parseOwnershipFiling(raw)).toEqual({
      rceptNo: "20241220000709",
      corpCode: "00126380",
      reporterName: "삼성물산",
      receivedOn: "2024-12-20",
      reportType: "일반",
      shares: 1198119017,
      sharesChange: -91303,
      ratio: 20.07,
      ratioChange: 0,
      reason: "- 보유주식수 변동\n- 보유주식등에 관한 계약의 변경",
    });
  });

  it("보고 사유가 비어 있으면 null로 바꾼다", () => {
    expect(
      parseOwnershipFiling({ ...raw, report_resn: "  " }).reason
    ).toBeNull();
  });

  it("모르는 보고 종류면 오류를 던진다", () => {
    expect(() => parseOwnershipFiling({ ...raw, report_tp: "기타" })).toThrow();
  });

  it("보유 주식 수가 비어 있으면 오류를 던진다", () => {
    expect(() => parseOwnershipFiling({ ...raw, stkqy: "-" })).toThrow();
  });
});
