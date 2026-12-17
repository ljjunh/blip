import { describe, expect, it } from "vitest";
import { formatKrw, formatKrwCompact } from "./format-krw";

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

describe("formatKrwCompact", () => {
  it("1조 미만은 억 단위로 쓴다", () => {
    expect(formatKrwCompact(884_000_000_000)).toBe("8,840억");
  });

  it("1조 이상은 소수 첫째 자리까지 조 단위로 쓴다", () => {
    expect(formatKrwCompact(97_146_675_000_000)).toBe("97.1조");
    expect(formatKrwCompact(300_870_903_000_000)).toBe("300.9조");
  });

  it("소수 자리가 0이면 쓰지 않는다", () => {
    expect(formatKrwCompact(3_000_000_000_000)).toBe("3조");
  });

  it("음수는 앞에 -를 붙인다", () => {
    expect(formatKrwCompact(-7_730_313_000_000)).toBe("-7.7조");
  });

  it("1억 미만은 만 단위, 1만 미만은 원 단위로 쓴다", () => {
    expect(formatKrwCompact(52_340_000)).toBe("5,234만");
    expect(formatKrwCompact(9_999)).toBe("9,999원");
  });

  it("반올림해서 단위가 올라가면 올라간 단위로 쓴다", () => {
    expect(formatKrwCompact(999_960_000_000)).toBe("1조");
  });
});
