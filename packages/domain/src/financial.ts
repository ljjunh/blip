import { parseDartNumber } from "./dart-number";

export type RawFinancialRow = {
  corp_code: string;
  bsns_year: string;
  fs_div: string;
  account_nm: string;
  currency: string;
  thstrm_amount?: string;
  frmtrm_amount?: string;
  bfefrmtrm_amount?: string;
};

type AmountField =
  | "revenue"
  | "operatingProfit"
  | "netIncome"
  | "totalAssets"
  | "totalLiabilities"
  | "totalEquity";

type Amounts = Record<AmountField, number | null>;

// 회사 한 곳의 한 해 재무(금액 원 단위, 값이 없으면 null)
export type Financial = Amounts & {
  corpCode: string;
  fiscalYear: number;
  isConsolidated: boolean;
};

// DART의 계정 이름이 어느 필드에 해당하는지. 금융 업종은 영업이익의 이름이 다름
const FIELD_BY_ACCOUNT: Record<string, AmountField> = {
  매출액: "revenue",
  영업이익: "operatingProfit",
  "영업이익(손실)": "operatingProfit",
  "당기순이익(손실)": "netIncome",
  자산총계: "totalAssets",
  부채총계: "totalLiabilities",
  자본총계: "totalEquity",
};

// 응답 하나에는 당기, 전기, 전전기 금액이 함께 들어있음
const AMOUNT_COLUMNS = [
  "thstrm_amount",
  "frmtrm_amount",
  "bfefrmtrm_amount",
] as const;

function readAmounts(
  rows: RawFinancialRow[],
  column: (typeof AMOUNT_COLUMNS)[number]
): Amounts {
  const amounts: Amounts = {
    revenue: null,
    operatingProfit: null,
    netIncome: null,
    totalAssets: null,
    totalLiabilities: null,
    totalEquity: null,
  };
  const seen = new Set<AmountField>();

  for (const row of rows) {
    const field = FIELD_BY_ACCOUNT[row.account_nm];
    // 당기순이익은 같은 값으로 두 번 나옴. 처음 것만 사용
    if (!field || seen.has(field)) {
      continue;
    }
    seen.add(field);
    amounts[field] = parseDartNumber(row[column] ?? "");
  }
  return amounts;
}

/**
 * DART 응답을 회사와 연도별 재무로 바꾼다. 여러 회사가 섞여 있어도 된다.
 * 연결 재무제표가 있으면 연결을, 없으면 별도를 쓴다.
 * 원화가 아닌 통화로 보고하는 회사는 넣지 않는다.
 */
export function parseFinancials(rows: RawFinancialRow[]): Financial[] {
  const rowsByCorp = new Map<string, RawFinancialRow[]>();
  for (const row of rows) {
    if (row.currency !== "KRW") {
      continue;
    }
    const corpRows = rowsByCorp.get(row.corp_code) ?? [];
    corpRows.push(row);
    rowsByCorp.set(row.corp_code, corpRows);
  }

  const financials: Financial[] = [];
  for (const [corpCode, corpRows] of rowsByCorp) {
    const isConsolidated = corpRows.some((row) => row.fs_div === "CFS");
    const used = corpRows.filter(
      (row) => row.fs_div === (isConsolidated ? "CFS" : "OFS")
    );
    const first = used[0];
    if (!first) {
      continue;
    }
    const latestYear = Number(first.bsns_year);

    for (const [yearsAgo, column] of AMOUNT_COLUMNS.entries()) {
      const amounts = readAmounts(used, column);
      // 설립된 지 얼마 안 된 회사는 전기, 전전기 금액이 없다.
      if (Object.values(amounts).every((amount) => amount === null)) {
        continue;
      }
      financials.push({
        corpCode,
        fiscalYear: latestYear - yearsAgo,
        isConsolidated,
        ...amounts,
      });
    }
  }
  return financials;
}
