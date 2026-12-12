/**
 * DART 응답의 숫자 문자열을 숫자로 바꾼다.
 * 값이 없음을 뜻하는 "-"와 빈 문자열은 null로 바꾼다.
 */
export function parseDartNumber(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "-") {
    return null;
  }

  const withoutCommas = trimmed.replaceAll(",", "");
  if (!/^-?\d+(\.\d+)?$/.test(withoutCommas)) {
    throw new Error(`DART 숫자 형식이 아닙니다: ${value}`);
  }

  // "-0.00"은 -0이 된다. 0을 더해 0으로 맞춘다.
  return Number(withoutCommas) + 0;
}
