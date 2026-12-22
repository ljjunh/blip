import { describe, expect, it } from "vitest";
import { isMarket, parseMarket } from "./market";

describe("isMarket", () => {
  it("시장 이름이면 true, 아니면 false", () => {
    expect(isMarket("KOSPI")).toBe(true);
    expect(isMarket("OTHER")).toBe(true);
    expect(isMarket("NASDAQ")).toBe(false);
    expect(isMarket("")).toBe(false);
  });
});

describe("parseMarket", () => {
  it("법인 구분을 시장으로 바꾼다", () => {
    expect(parseMarket("Y")).toBe("KOSPI");
    expect(parseMarket("K")).toBe("KOSDAQ");
    expect(parseMarket("N")).toBe("KONEX");
    expect(parseMarket("E")).toBe("OTHER");
  });

  it("모르는 법인 구분이면 오류를 던진다", () => {
    expect(() => parseMarket("X")).toThrow();
    expect(() => parseMarket("")).toThrow();
  });
});
