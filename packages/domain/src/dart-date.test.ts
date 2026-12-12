import { describe, expect, it } from "vitest";
import { parseDartDate } from "./dart-date";

describe("parseDartDate", () => {
  it("숫자 여덟 글자로 된 문자열을 연-월-일 형식으로 바꾼다", () => {
    expect(parseDartDate("20261002")).toBe("2026-10-02");
  });

  it("이미 연-월-일 형식이면 그대로 돌려준다", () => {
    expect(parseDartDate("2024-12-20")).toBe("2024-12-20");
  });

  it("두 형식이 아니면 오류를 던진다", () => {
    expect(() => parseDartDate("2026100")).toThrow();
    expect(() => parseDartDate("2026-1002")).toThrow();
    expect(() => parseDartDate("2026.10.02")).toThrow();
    expect(() => parseDartDate("")).toThrow();
  });
});
