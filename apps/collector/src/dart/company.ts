import { parseMarket } from "@blip/domain";
import type { Market } from "@blip/domain";

type CompanyResponse = {
  status: string;
  message: string;
  corp_cls?: string;
};

// 회사 한 곳이 어느 시장에 상장되어 있는지
export async function fetchMarket(
  dartKey: string,
  corpCode: string
): Promise<Market> {
  const response = await fetch(
    `https://opendart.fss.or.kr/api/company.json?crtfc_key=${dartKey}&corp_code=${corpCode}`
  );
  if (!response.ok) {
    throw new Error(`DART 회사 상세 요청 실패: HTTP ${response.status}`);
  }

  const body = (await response.json()) as CompanyResponse;
  if (body.status !== "000" || body.corp_cls === undefined) {
    throw new Error(`DART 회사 상세 요청 실패: ${body.status} ${body.message}`);
  }
  return parseMarket(body.corp_cls);
}
