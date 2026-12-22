// 회사가 상장된 시장. OTHER는 상장폐지 등으로 어느 시장에도 없는 경우
export type Market = "KOSPI" | "KOSDAQ" | "KONEX" | "OTHER";

const MARKET_BY_CORP_CLS: Record<string, Market> = {
  Y: "KOSPI",
  K: "KOSDAQ",
  N: "KONEX",
  E: "OTHER",
};

const MARKETS: readonly string[] = Object.values(MARKET_BY_CORP_CLS);

// DB에서 읽은 문자열이 시장 이름인지 확인
export function isMarket(value: string): value is Market {
  return MARKETS.includes(value);
}

// DART의 법인 구분(corp_cls)을 시장으로 바꿈
export function parseMarket(corpCls: string): Market {
  const market = MARKET_BY_CORP_CLS[corpCls];
  if (!market) {
    throw new Error(`모르는 법인 구분입니다: ${corpCls}`);
  }
  return market;
}
