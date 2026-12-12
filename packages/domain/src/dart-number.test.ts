import { describe, expect, it } from "vitest";
import { parseDartNumber } from "./dart-number";

describe("parseDartNumber", () => {
  it("쉼표가 든 정수를 숫자로 바꾼다", () => {
    expect(parseDartNumber("1,198,119,017")).toBe(1198119017);
  });

  it("음수를 바꾼다", () => {
    expect(parseDartNumber("-91,303")).toBe(-91303);
  });

  it("소수를 바꾼다", () => {
    expect(parseDartNumber("20.07")).toBe(20.07);
  });

  it('"-0.00"을 -0이 아니라 0으로 바꾼다', () => {
    expect(parseDartNumber("-0.00")).toBe(0);
  });

  it('값이 없음을 뜻하는 "-"와 빈 문자열은 null로 바꾼다', () => {
    expect(parseDartNumber("-")).toBeNull();
    expect(parseDartNumber("")).toBeNull();
    expect(parseDartNumber("  ")).toBeNull();
  });

  it("JavaScript가 정확히 표현하는 범위의 큰 금액을 그대로 바꾼다", () => {
    expect(parseDartNumber("566,942,110,000,000")).toBe(566942110000000);
  });

  it("숫자 형식이 아니면 오류를 던진다", () => {
    expect(() => parseDartNumber("abc")).toThrow();
    expect(() => parseDartNumber("1,2,3.4.5")).toThrow();
    expect(() => parseDartNumber("12원")).toThrow();
  });
});
