import { parseDividends } from "@blip/domain";
import type { Dividend, RawDividendRow } from "@blip/domain";

type DividendResponse = {
  status: string;
  message: string;
  list?: RawDividendRow[];
};

// 연간 사업보고서를 뜻하는 DART의 보고서 코드
const ANNUAL_REPORT = "11011";

// 여러 회사의 사업보고서 배당 사항을 받음. 응답 하나에 그 해와 앞의 두 해, 총 3년 치
export async function fetchDividends(
  dartKey: string,
  corpCodes: string[],
  year: number
): Promise<Dividend[]> {
  const response = await fetch(
    `https://opendart.fss.or.kr/api/alotMatter.json?crtfc_key=${dartKey}&corp_code=${corpCodes.join(
      ","
    )}&bsns_year=${year}&reprt_code=${ANNUAL_REPORT}`
  );
  if (!response.ok) {
    throw new Error(`DART 배당 요청 실패: HTTP ${response.status}`);
  }

  const body = (await response.json()) as DividendResponse;

  // 013은 요청한 회사 중 그 해 사업보고서를 낸 곳이 하나도 없다는 뜻이다.
  if (body.status === "013") {
    return [];
  }
  if (body.status !== "000") {
    throw new Error(`DART 배당 요청 실패: ${body.status} ${body.message}`);
  }

  return parseDividends(body.list ?? [], year);
}
