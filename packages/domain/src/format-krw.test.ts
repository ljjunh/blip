import { describe, expect, it } from "vitest";
import { formatKrw } from "./format-krw";

describe("formatKrw", () => {
  it("1억 이상은 억 단위로 쓴다", () => {
    expect(formatKrw(884_000_000_000)).toBe("8,840억 원");
  });

  it("1조 이상은 조와 억을 함께 쓴다", () => {
    expect(formatKrw(97_146_675_000_000)).toBe("97조 1,467억 원");
  });

  it("억이 0이면 조만 쓴다", () => {
    expect(formatKrw(3_000_000_000_000)).toBe("3조 원");
  });

  it("음수는 앞에 -를 붙인다", () => {
    expect(formatKrw(-7_730_313_000_000)).toBe("-7조 7,303억 원");
  });

  it("1억 미만은 만 단위로 쓴다", () => {
    expect(formatKrw(52_340_000)).toBe("5,234만 원");
  });

  it("1만 미만은 원 단위로 쓴다", () => {
    expect(formatKrw(9_999)).toBe("9,999원");
    expect(formatKrw(0)).toBe("0원");
  });

  it("반올림해서 단위가 올라가면 올라간 단위로 쓴다", () => {
    expect(formatKrw(99_995_000)).toBe("1억 원");
    expect(formatKrw(999_999_990_000)).toBe("1조 원");
  });
});
