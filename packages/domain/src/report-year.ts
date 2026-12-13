const KST_OFFSET = 9 * 60 * 60 * 1000;

/**
 * 사업보고서가 나와 있는 가장 최근 사업연도.
 * 12월 결산 회사의 제출 기한이 3월 말이라, 한국 날짜로 4월 1일부터 전년도로 본다.
 * 코드가 어느 timezone에서 실행되든 한국 날짜를 기준으로 한다.
 */
export function latestReportYear(now: Date): number {
  const kst = new Date(now.getTime() + KST_OFFSET);
  const year = kst.getUTCFullYear();
  return kst.getUTCMonth() >= 3 ? year - 1 : year - 2;
}
