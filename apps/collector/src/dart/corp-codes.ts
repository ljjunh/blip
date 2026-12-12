import { XMLParser } from "fast-xml-parser";
import { strFromU8, unzipSync } from "fflate";

// 상장 회사 하나. DART 회사 목록에서 필요한 값만 남긴 것
export type ListedCorp = {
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

// DART에 등록된 회사 약 12만 곳 중 상장 회사만 돌려줌
export async function fetchListedCorps(dartKey: string): Promise<ListedCorp[]> {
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
