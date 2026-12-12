/**
 * DART 응답의 날짜 문자열을 "2026-10-02" 형식으로 바꾼다.
 * API에 따라 "20261002" or "2026-10-02"로 온다.
 */
export function parseDartDate(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  if (/^\d{8}$/.test(value)) {
    return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
  }

  throw new Error(`DART 날짜 형식이 아닙니다: ${value}`);
}
