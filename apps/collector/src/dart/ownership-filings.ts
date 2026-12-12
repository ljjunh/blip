import { parseOwnershipFiling } from "@blip/domain";
import type { OwnershipFiling, RawOwnershipFiling } from "@blip/domain";

type MajorStockResponse = {
  status: string;
  message: string;
  list?: RawOwnershipFiling[];
};

// 회사 한 곳의 대량보유 공시를 받음 (DART는 최근 약 2년치만 줌)
export async function fetchOwnershipFilings(
  dartKey: string,
  corpCode: string
): Promise<OwnershipFiling[]> {
  const response = await fetch(
    `https://opendart.fss.or.kr/api/majorstock.json?crtfc_key=${dartKey}&corp_code=${corpCode}`
  );
  if (!response.ok) {
    throw new Error(
      `DART 지분 공시 요청 실패 (${corpCode}: HTTP ${response.status})`
    );
  }

  const body = (await response.json()) as MajorStockResponse;

  // 013은 "조회된 데이터 없음" 오류가 아니라 공시가 0건인 회사
  if (body.status === "013") {
    return [];
  }
  if (body.status !== "000") {
    throw new Error(
      `DART 지분 공시 요청 실패 (${corpCode}: ${body.status} ${body.message})`
    );
  }

  return (body.list ?? []).map(parseOwnershipFiling);
}
