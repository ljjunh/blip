import { describe, expect, it } from "vitest";
import { parseDartDate } from "./dart-date";

describe("parseDartDate", () => {
  it("숫자 여덟 글자로 된 문자열을 연-월-일 형식으로 바꾼다", () => {
    expect(parseDartDate("20261002")).toBe("2026-10-02");
  });

  it("숫자 여덟 글자로 된 문자열이 아니면 오류를 던진다", () => {
    expect(() => parseDartDate("2026-10-02")).toThrow(); // 줄표가 섞임
    expect(() => parseDartDate("2026100")).toThrow(); // 일곱 글자
    expect(() => parseDartDate("")).toThrow(); // 빈 문자열
  });
});
