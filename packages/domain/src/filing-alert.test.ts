import { describe, expect, it } from "vitest";
import { changeLabel, filingAlert, ratioLabel } from "./filing-alert";
import type { FilingEntry } from "./move";

function entry(
  rceptNo: string,
  name: string,
  kind: FilingEntry["kind"],
  ratioChange: number,
  ratio: number
): FilingEntry {
  return {
    rceptNo,
    name,
    receivedOn: "2026-10-02",
    kind,
    ratioChange,
    ratio,
    group: "institution",
  };
}

describe("changeLabel", () => {
  it("종류마다 다른 말로 적는다", () => {
    expect(changeLabel({ kind: "entered", ratioChange: 5.01 })).toBe(
      "새로 들어옴"
    );
    expect(changeLabel({ kind: "increased", ratioChange: 1.1 })).toBe(
      "1.10%p 늘림"
    );
    expect(changeLabel({ kind: "decreased", ratioChange: 1.03 })).toBe(
      "1.03%p 줄임"
    );
    expect(changeLabel({ kind: "exited", ratioChange: 2.07 })).toBe(
      "5% 아래로 줄임"
    );
    expect(changeLabel({ kind: "unchanged", ratioChange: 0 })).toBe(
      "변화 없음"
    );
  });
});

describe("ratioLabel", () => {
  it("소수 둘째 자리까지 적는다", () => {
    expect(ratioLabel(10.86)).toBe("지분 10.86%");
    expect(ratioLabel(5)).toBe("지분 5.00%");
  });
});

describe("filingAlert", () => {
  it("공시가 하나면 보고자, 변화, 지분을 적고 공시 번호를 준다", () => {
    expect(
      filingAlert("한솔케미칼", [
        entry("20261002000001", "국민연금공단", "decreased", 1.03, 10.86),
      ])
    ).toEqual({
      title: "한솔케미칼",
      body: "국민연금공단 · 1.03%p 줄임 · 지분 10.86%",
      rceptNo: "20261002000001",
    });
  });

  it("여러 곳이면 몇 곳인지만 적고 공시 번호는 주지 않는다", () => {
    expect(
      filingAlert("한솔케미칼", [
        entry("20261002000001", "국민연금공단", "decreased", 1.03, 10.86),
        entry("20261002000002", "베어링자산운용", "entered", 5.01, 5.01),
        entry("20261002000003", "블랙록", "increased", 1.1, 6.21),
      ])
    ).toEqual({
      title: "한솔케미칼",
      body: "큰손 3곳이 지분을 바꿨어요",
      rceptNo: null,
    });
  });

  it("같은 곳이 여러 번 공시하면 한 곳으로 센다", () => {
    expect(
      filingAlert("한솔케미칼", [
        entry("20261002000001", "국민연금공단", "decreased", 1.03, 10.86),
        entry("20261002000002", "국민연금공단", "decreased", 0.5, 10.36),
      ])
    ).toEqual({
      title: "한솔케미칼",
      body: "국민연금공단 · 공시 2건이 올라왔어요",
      rceptNo: null,
    });
  });

  it("지분이 그대로인 공시는 세지 않는다", () => {
    expect(
      filingAlert("한솔케미칼", [
        entry("20261002000001", "국민연금공단", "decreased", 1.03, 10.86),
        entry("20261002000002", "오너", "unchanged", 0, 30),
      ])?.body
    ).toBe("국민연금공단 · 1.03%p 줄임 · 지분 10.86%");
  });

  it("알릴 것이 없으면 null", () => {
    expect(filingAlert("한솔케미칼", [])).toBeNull();
    expect(
      filingAlert("한솔케미칼", [
        entry("20261002000002", "오너", "unchanged", 0, 30),
      ])
    ).toBeNull();
  });
});
