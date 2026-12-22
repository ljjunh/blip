import type { Market } from "@blip/domain";

/** 화면이 쓰는 회사 정보 */
export type Company = {
  /** DART의 회사 고유번호. 재무, 배당을 찾는 key */
  corpCode: string;
  /** 주소에 쓰는 6자리 종목 코드 */
  stockCode: string;
  name: string;
  /** 모르면 null */
  market: Market | null;
};
