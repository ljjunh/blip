import { describe, expect, it } from "vitest";
import { parseDividends } from "./dividend";
import type { RawDividendRow } from "./dividend";

// 테스트용 항목. 값은 당기, 전기, 전전기 순서
function row(
  se: string,
  stockKind: string,
  values: [string, string, string],
  corpCode = "00126380"
): RawDividendRow {
  return {
    corp_code: corpCode,
    se,
    stock_knd: stockKind,
    thstrm: values[0],
    frmtrm: values[1],
    lwfr: values[2],
  };
}

describe("parseDividends", () => {
  it("보통주의 배당을 연도별로 바꾼다", () => {
    const dividends = parseDividends(
      [
        row("(연결)현금배당성향(%)", "-", ["25.10", "29.20", "67.80"]),
        row("현금배당수익률(%)", "보통주", ["1.50", "2.70", "1.90"]),
        row("현금배당수익률(%)", "우선주", ["1.90", "3.30", "2.40"]),
        row("주당 현금배당금(원)", "보통주", ["1,668", "1,446", "1,444"]),
        row("주당 현금배당금(원)", "우선주", ["1,669", "1,447", "1,445"]),
      ],
      2025
    );

    expect(dividends).toEqual([
      {
        corpCode: "00126380",
        fiscalYear: 2025,
        perShare: 1668,
        yieldPct: 1.5,
        payoutPct: 25.1,
      },
      {
        corpCode: "00126380",
        fiscalYear: 2024,
        perShare: 1446,
        yieldPct: 2.7,
        payoutPct: 29.2,
      },
      {
        corpCode: "00126380",
        fiscalYear: 2023,
        perShare: 1444,
        yieldPct: 1.9,
        payoutPct: 67.8,
      },
    ]);
  });

  it("우선주가 먼저 나와도 보통주를 쓴다", () => {
    const dividends = parseDividends(
      [
        row("주당 현금배당금(원)", "우선주", ["900", "-", "-"]),
        row("주당 현금배당금(원)", "보통주", ["800", "-", "-"]),
      ],
      2025
    );

    expect(dividends.map((dividend) => dividend.perShare)).toEqual([800]);
  });

  it("주식 종류의 표기가 달라도 보통주로 알아본다", () => {
    for (const stockKind of ["보통주식", " 보통주 ", "보 통 주"]) {
      const dividends = parseDividends(
        [
          row("주당 현금배당금(원)", "우선주", ["900", "-", "-"]),
          row("주당 현금배당금(원)", stockKind, ["800", "-", "-"]),
        ],
        2025
      );

      expect(dividends.map((dividend) => dividend.perShare)).toEqual([800]);
    }
  });

  it("주식 종류가 적혀 있지 않으면 첫 항목을 쓴다", () => {
    const dividends = parseDividends(
      [
        row("주당 현금배당금(원)", "-", ["2,500", "1,650", "-"]),
        row("주당 현금배당금(원)", "-", ["-", "-", "-"]),
      ],
      2025
    );

    expect(dividends.map((dividend) => dividend.perShare)).toEqual([
      2500, 1650,
    ]);
  });

  it("숫자 자리의 #######는 값이 없는 것으로 본다", () => {
    const dividends = parseDividends(
      [
        row("(연결)현금배당성향(%)", "-", ["#######", "34.27", "46.28"]),
        row("주당 현금배당금(원)", "보통주", ["100", "100", "100"]),
      ],
      2025
    );

    expect(dividends.map((dividend) => dividend.payoutPct)).toEqual([
      null,
      34.27,
      46.28,
    ]);
  });

  it("세 값이 모두 없는 해는 넣지 않는다", () => {
    const dividends = parseDividends(
      [
        row("(연결)현금배당성향(%)", "-", ["-", "-", "-"]),
        row("현금배당수익률(%)", "보통주", ["-", "-", "-"]),
        row("주당 현금배당금(원)", "보통주", ["-", "-", "-"]),
      ],
      2025
    );

    expect(dividends).toEqual([]);
  });

  it("여러 회사가 섞여 있으면 회사별로 나눈다", () => {
    const dividends = parseDividends(
      [
        row("주당 현금배당금(원)", "보통주", ["1,668", "-", "-"]),
        row("주당 현금배당금(원)", "보통주", ["4,367", "-", "-"], "00688996"),
      ],
      2025
    );

    expect(
      dividends.map((dividend) => [dividend.corpCode, dividend.perShare])
    ).toEqual([
      ["00126380", 1668],
      ["00688996", 4367],
    ]);
  });
});
