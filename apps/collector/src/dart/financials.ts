import { parseFinancials } from "@blip/domain";
import type { Financial, RawFinancialRow } from "@blip/domain";

type MultiAccountResponse = {
  status: string;
  message: string;
  list?: RawFinancialRow[];
};

// 연간 사업보고서를 뜻하는 DART의 보고서 코드
const ANNUAL_REPORT = "11011";

// 여러 회사의 사업보고서 주요 재무를 받음 한 번에 100곳까지 가능, 응답 하나에 그 해와 앞의 두 해, 총 3년 치
export async function fetchFinancials(
  dartKey: string,
  corpCodes: string[],
  year: number
): Promise<Financial[]> {
  const response = await fetch(
    `https://opendart.fss.or.kr/api/fnlttMultiAcnt.json?crtfc_key=${dartKey}&corp_code=${corpCodes.join(
      ","
    )}&bsns_year=${year}&reprt_code=${ANNUAL_REPORT}`
  );
  if (!response.ok) {
    throw new Error(`DART 재무 요청 실패: HTTP ${response.status}`);
  }

  const body = (await response.json()) as MultiAccountResponse;

  // 013은 요청한 회사 중 그 해 사업보고서를 낸 곳이 하나도 없다는 뜻이다.
  if (body.status === "013") {
    return [];
  }
  if (body.status !== "000") {
    throw new Error(`DART 재무 요청 실패: ${body.status} ${body.message}`);
  }

  return parseFinancials(body.list ?? []);
}
