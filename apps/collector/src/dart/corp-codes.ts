import { XMLParser } from "fast-xml-parser";
import { strFromU8, unzipSync } from "fflate";

// 종목 코드가 있는 회사. 상장폐지된 회사도 포함
export type Corp = {
  corpCode: string;
  stockCode: string;
  name: string;
};

// DART 회사 목록 XML의 항목 하나
type RawCrop = {
  corp_code: string;
  corp_name: string;
  stock_code: string;
};

// DART에 등록된 회사 약 12만 곳 중 종목 코드가 있는 회사를 돌려줌
// 상장폐지된 회사도 포함. 지금 상장된 회사는 companies.market으로 구분
export async function fetchCorps(dartKey: string): Promise<Corp[]> {
  const response = await fetch(
    `https://opendart.fss.or.kr/api/corpCode.xml?crtfc_key=${dartKey}`
  );
  if (!response.ok) {
    throw new Error(`DART 회사 목록 요청 실패: HTTP ${response.status}`);
  }

  const zip = unzipSync(new Uint8Array(await response.arrayBuffer()));
  const file = zip["CORPCODE.xml"];
  if (!file) {
    throw new Error("DART 회사 목록 zip 안에 CORPCODE.xml이 없습니다.");
  }

  const parser = new XMLParser({ parseTagValue: false });
  const corps: RawCrop[] = parser.parse(strFromU8(file)).result.list;

  return corps
    .filter((corp) => corp.stock_code.trim() !== "")
    .map((corp) => ({
      corpCode: corp.corp_code,
      stockCode: corp.stock_code,
      name: corp.corp_name,
    }));
}
