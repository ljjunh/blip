import { describe, expect, it } from "vitest";
import { latestReportYear } from "./report-year";

describe("latestReportYear", () => {
  it("4월부터는 전년도다", () => {
    expect(latestReportYear(new Date("2026-12-13T03:00:00Z"))).toBe(2025);
  });

  it("3월까지는 전전년도다", () => {
    expect(latestReportYear(new Date("2026-02-10T03:00:00Z"))).toBe(2024);
  });

  it("한국 시간으로 3월 31일 23시 59분 59초까지는 전전년도다", () => {
    expect(latestReportYear(new Date("2026-03-31T14:59:59Z"))).toBe(2024);
  });

  it("한국 시간으로 4월 1일 0시부터 전년도다", () => {
    expect(latestReportYear(new Date("2026-03-31T15:00:00Z"))).toBe(2025);
  });

  it("해가 바뀌어도 결과는 그대로다", () => {
    // 한국 시간으로 2026년 12월 31일 23시 59분 59초와 2027년 1월 1일 0시
    expect(latestReportYear(new Date("2026-12-31T14:59:59Z"))).toBe(2025);
    expect(latestReportYear(new Date("2026-12-31T15:00:00Z"))).toBe(2025);
  });
});
