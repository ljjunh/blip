import { describe, expect, it } from "vitest";
import { yearlyTrend } from "./yearly-trend";

describe("yearlyTrend", () => {
  it("3년 치가 계속 늘었으면 2년 연속 증가다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: 300 },
        { year: 2024, value: 200 },
        { year: 2023, value: 100 },
      ])
    ).toEqual({ direction: "up", years: 2 });
  });

  it("계속 줄었으면 연속 감소다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: 100 },
        { year: 2024, value: 200 },
        { year: 2023, value: 300 },
      ])
    ).toEqual({ direction: "down", years: 2 });
  });

  it("방향이 바뀌면 최근 방향만 센다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: 300 },
        { year: 2024, value: 100 },
        { year: 2023, value: 200 },
      ])
    ).toEqual({ direction: "up", years: 1 });
  });

  it("순서가 섞여 있어도 연도 기준으로 센다", () => {
    expect(
      yearlyTrend([
        { year: 2023, value: 100 },
        { year: 2025, value: 300 },
        { year: 2024, value: 200 },
      ])
    ).toEqual({ direction: "up", years: 2 });
  });

  it("값이 비어 있는 해에서 멈춘다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: 300 },
        { year: 2024, value: 200 },
        { year: 2023, value: null },
      ])
    ).toEqual({ direction: "up", years: 1 });
  });

  it("연도가 건너뛰면 비교하지 않는다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: 300 },
        { year: 2023, value: 100 },
      ])
    ).toBeNull();
  });

  it("최근 값이 비어 있거나 전년과 같으면 null이다", () => {
    expect(
      yearlyTrend([
        { year: 2025, value: null },
        { year: 2024, value: 200 },
      ])
    ).toBeNull();
    expect(
      yearlyTrend([
        { year: 2025, value: 200 },
        { year: 2024, value: 200 },
      ])
    ).toBeNull();
  });

  it("1년 치 이하면 null이다", () => {
    expect(yearlyTrend([{ year: 2025, value: 300 }])).toBeNull();
    expect(yearlyTrend([])).toBeNull();
  });
});
