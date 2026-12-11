/** DART 공시의 날짜 문자열("20261002")을 "2026-10-02" 형식으로 바꿈 */
export function parseDartDate(value: string): string {
  if (!/^\d{8}$/.test(value)) {
    throw new Error(`DART 날짜 형식이 아닙니다: ${value}`);
  }
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
}
