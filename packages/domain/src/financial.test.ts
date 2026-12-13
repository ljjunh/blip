import { describe, expect, it } from "vitest";
import { parseFinancials } from "./financial";
import type { RawFinancialRow } from "./financial";

// 테스트용 항목. 금액은 당기, 전기, 전전기 순서
function row(
  fsDiv: string,
  accountName: string,
  amounts: [string, string, string],
  overrides: Partial<RawFinancialRow> = {}
): RawFinancialRow {
  return {
    corp_code: "00126380",
    bsns_year: "2025",
    fs_div: fsDiv,
    account_nm: accountName,
    currency: "KRW",
    thstrm_amount: amounts[0],
    frmtrm_amount: amounts[1],
    bfefrmtrm_amount: amounts[2],
    ...overrides,
  };
}

describe("parseFinancials", () => {
  it("계정별 항목을 연도별 재무로 바꾼다", () => {
    const financials = parseFinancials([
      row("CFS", "자산총계", ["600", "500", "400"]),
      row("CFS", "부채총계", ["200", "180", "150"]),
      row("CFS", "자본총계", ["400", "320", "250"]),
      row("CFS", "매출액", ["1,000", "900", "800"]),
      row("CFS", "영업이익", ["100", "-50", "80"]),
      row("CFS", "당기순이익(손실)", ["70", "-60", "50"]),
    ]);

    expect(financials).toEqual([
      {
        corpCode: "00126380",
        fiscalYear: 2025,
        isConsolidated: true,
        revenue: 1000,
        operatingProfit: 100,
        netIncome: 70,
        totalAssets: 600,
        totalLiabilities: 200,
        totalEquity: 400,
      },
      {
        corpCode: "00126380",
        fiscalYear: 2024,
        isConsolidated: true,
        revenue: 900,
        operatingProfit: -50,
        netIncome: -60,
        totalAssets: 500,
        totalLiabilities: 180,
        totalEquity: 320,
      },
      {
        corpCode: "00126380",
        fiscalYear: 2023,
        isConsolidated: true,
        revenue: 800,
        operatingProfit: 80,
        netIncome: 50,
        totalAssets: 400,
        totalLiabilities: 150,
        totalEquity: 250,
      },
    ]);
  });

  it("연결과 별도가 함께 있으면 연결을 쓴다", () => {
    const financials = parseFinancials([
      row("OFS", "매출액", ["10", "9", "8"]),
      row("CFS", "매출액", ["1,000", "900", "800"]),
    ]);

    expect(financials.map((financial) => financial.revenue)).toEqual([
      1000, 900, 800,
    ]);
    expect(financials[0]?.isConsolidated).toBe(true);
  });

  it("연결이 없으면 별도를 쓴다", () => {
    const financials = parseFinancials([
      row("OFS", "매출액", ["10", "9", "8"]),
    ]);

    expect(financials[0]?.revenue).toBe(10);
    expect(financials[0]?.isConsolidated).toBe(false);
  });

  it("금융 업종은 매출액이 없고 영업이익의 이름이 다르다", () => {
    const financials = parseFinancials([
      row("CFS", "자산총계", ["900", "800", "700"]),
      row("CFS", "영업이익(손실)", ["85", "80", "75"]),
    ]);

    expect(financials[0]?.revenue).toBeNull();
    expect(financials[0]?.operatingProfit).toBe(85);
  });

  it("같은 계정이 두 번 나오면 처음 것을 쓴다", () => {
    const financials = parseFinancials([
      row("CFS", "당기순이익(손실)", ["70", "60", "50"]),
      row("CFS", "당기순이익(손실)", ["71", "61", "51"]),
    ]);

    expect(financials[0]?.netIncome).toBe(70);
  });

  it("금액이 하나도 없는 연도는 만들지 않는다", () => {
    const financials = parseFinancials([
      row("CFS", "매출액", ["1,000", "900", "-"]),
      row("CFS", "영업이익", ["100", "-", "-"]),
    ]);

    expect(financials.map((financial) => financial.fiscalYear)).toEqual([
      2025, 2024,
    ]);
    expect(financials[1]?.operatingProfit).toBeNull();
  });

  it("원화가 아닌 통화로 보고하는 회사는 넣지 않는다", () => {
    const financials = parseFinancials([
      row("CFS", "매출액", ["1,000", "900", "800"], { currency: "JPY" }),
    ]);

    expect(financials).toEqual([]);
  });
});
