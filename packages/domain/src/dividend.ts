import { parseDartNumber } from "./dart-number";

export type RawDividendRow = {
  corp_code: string;
  se: string;
  stock_knd: string;
  thstrm: string;
  frmtrm: string;
  lwfr: string;
};

// 회사 한 곳의 한 해 배당(보통주 기준, 값이 없으면 null)
export type Dividend = {
  corpCode: string;
  fiscalYear: number;
  perShare: number | null;
  yieldPct: number | null;
  payoutPct: number | null;
};

const PER_SHARE = "주당 현금배당금(원)";
const YIELD = "현금배당수익률(%)";
const PAYOUT = "(연결)현금배당성향(%)";

// 응답 하나에는 당기, 전기, 전전기 값이 함께 들어있음
const VALUE_COLUMNS = ["thstrm", "frmtrm", "lwfr"] as const;

// 주식 종류는 회사가 자유롭게 적는다. "보통주식", " 보통주 "도 있고 전부 "-"인 회사도 많다.
// 보통주라고 적힌 항목이 없으면 첫 항목을 보통주로 본다.
function findCommonStockRow(
  rows: RawDividendRow[],
  se: string
): RawDividendRow | undefined {
  const candidates = rows.filter((row) => row.se === se);
  return (
    candidates.find((row) =>
      row.stock_knd.replace(/\s/g, "").startsWith("보통주")
    ) ?? candidates[0]
  );
}

function readValue(
  row: RawDividendRow | undefined,
  column: (typeof VALUE_COLUMNS)[number]
): number | null {
  if (!row) {
    return null;
  }
  const value = row[column];
  // 숫자 자리에 "#######"가 들어 있는 공시가 있다. 값이 없는 것으로 본다.
  return value.includes("#") ? null : parseDartNumber(value);
}

/**
 * DART 응답을 회사와 연도별 배당으로 바꾼다. 여러 회사가 섞여 있어도 된다.
 * 응답에 사업연도가 없어서 요청할 때 쓴 연도를 받는다.
 */
export function parseDividends(
  rows: RawDividendRow[],
  year: number
): Dividend[] {
  const rowsByCorp = new Map<string, RawDividendRow[]>();
  for (const row of rows) {
    const corpRows = rowsByCorp.get(row.corp_code) ?? [];
    corpRows.push(row);
    rowsByCorp.set(row.corp_code, corpRows);
  }

  const dividends: Dividend[] = [];
  for (const [corpCode, corpRows] of rowsByCorp) {
    const perShareRow = findCommonStockRow(corpRows, PER_SHARE);
    const yieldRow = findCommonStockRow(corpRows, YIELD);
    const payoutRow = findCommonStockRow(corpRows, PAYOUT);

    for (const [yearsAgo, column] of VALUE_COLUMNS.entries()) {
      const perShare = readValue(perShareRow, column);
      const yieldPct = readValue(yieldRow, column);
      const payoutPct = readValue(payoutRow, column);
      // 배당하지 않은 해는 세 값이 모두 없다.
      if (perShare === null && yieldPct === null && payoutPct === null) {
        continue;
      }
      dividends.push({
        corpCode,
        fiscalYear: year - yearsAgo,
        perShare,
        yieldPct,
        payoutPct,
      });
    }
  }
  return dividends;
}
