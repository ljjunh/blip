import { describe, expect, it } from "vitest";
import {
  filingDetail,
  filingHistory,
  majorMoves,
  recentMoves,
} from "./move";

function filing(
  rceptNo: string,
  reporterName: string,
  receivedOn: string,
  ratio: number,
  ratioChange: number
) {
  return { rceptNo, reporterName, receivedOn, ratio, ratioChange };
}

describe("recentMoves", () => {
  it("움직임의 종류를 가린다", () => {
    const moves = recentMoves(
      [
        filing("20261004000001", "새로들어온곳", "2026-10-04", 5.01, 5.01),
        filing("20261003000001", "늘린곳", "2026-10-03", 7.2, 1.1),
        filing("20261002000001", "줄인곳", "2026-10-02", 10.86, -1.03),
        filing("20261001000001", "내려간곳", "2026-10-01", 4.01, -2.07),
      ],
      "2026-09-01"
    );

    expect(moves.map((move) => [move.name, move.kind])).toEqual([
      ["새로들어온곳", "entered"],
      ["늘린곳", "increased"],
      ["줄인곳", "decreased"],
      ["내려간곳", "exited"],
    ]);
  });

  it("바뀐 크기는 방향과 상관없이 양수로 돌려준다", () => {
    const [move] = recentMoves(
      [filing("20261002000001", "줄인곳", "2026-10-02", 10.86, -1.03)],
      "2026-09-01"
    );

    expect(move).toEqual({
      rceptNo: "20261002000001",
      name: "줄인곳",
      receivedOn: "2026-10-02",
      kind: "decreased",
      ratioChange: 1.03,
      ratio: 10.86,
    });
  });

  it("비율이 그대로인 공시는 뺀다", () => {
    const moves = recentMoves(
      [filing("20261002000001", "계약만바꾼곳", "2026-10-02", 43.82, 0)],
      "2026-09-01"
    );

    expect(moves).toEqual([]);
  });

  it("since보다 앞선 공시는 빼고, since 당일은 넣는다", () => {
    const moves = recentMoves(
      [
        filing("20260901000001", "당일", "2026-09-01", 6, 1),
        filing("20260831000001", "하루전", "2026-08-31", 6, 1),
      ],
      "2026-09-01"
    );

    expect(moves.map((move) => move.name)).toEqual(["당일"]);
  });

  it("최근 순서로 돌려주고, 같은 날이면 공시 번호가 큰 것이 먼저다", () => {
    const moves = recentMoves(
      [
        filing("20260914000001", "가", "2026-09-14", 6, 1),
        filing("20261002000001", "나", "2026-10-02", 6, 1),
        filing("20261002000002", "다", "2026-10-02", 6, 1),
      ],
      "2026-09-01"
    );

    expect(moves.map((move) => move.name)).toEqual(["다", "나", "가"]);
  });
});

describe("majorMoves", () => {
  it("1%p 이상 바뀐 것만 남기고, 1%p 딱 맞는 것은 넣는다", () => {
    const moves = majorMoves([
      { rceptNo: "1", ratioChange: 0.99 },
      { rceptNo: "2", ratioChange: 1 },
      { rceptNo: "3", ratioChange: 1.53 },
    ]);

    expect(moves.map((move) => move.rceptNo)).toEqual(["3", "2"]);
  });

  it("크게 바뀐 순서로 돌려주고, 같은 크기면 공시 번호가 큰 것이 먼저다", () => {
    const moves = majorMoves([
      { rceptNo: "20261223000001", ratioChange: 3.19 },
      { rceptNo: "20261223000002", ratioChange: 11.24 },
      { rceptNo: "20261223000003", ratioChange: 3.19 },
    ]);

    expect(moves.map((move) => move.rceptNo)).toEqual([
      "20261223000002",
      "20261223000003",
      "20261223000001",
    ]);
  });

  it("받은 배열의 순서는 바꾸지 않는다", () => {
    const input = [
      { rceptNo: "1", ratioChange: 1 },
      { rceptNo: "2", ratioChange: 5 },
    ];

    majorMoves(input);

    expect(input.map((move) => move.rceptNo)).toEqual(["1", "2"]);
  });
});

describe("filingHistory", () => {
  it("비율이 그대로인 공시도 넣고, 종류를 unchanged로 둔다", () => {
    const entries = filingHistory([
      {
        ...filing("20261007000001", "오너", "2026-10-07", 13.65, 0),
        reportType: "일반",
      },
      {
        ...filing("20261002000001", "줄인곳", "2026-10-02", 10.86, -1.03),
        reportType: "약식",
      },
    ]);

    expect(entries.map((entry) => [entry.name, entry.kind])).toEqual([
      ["오너", "unchanged"],
      ["줄인곳", "decreased"],
    ]);
  });

  it("약식 보고는 기관·외국인, 일반 보고는 오너 쪽으로 묶는다", () => {
    const entries = filingHistory([
      {
        ...filing("20261007000001", "오너", "2026-10-07", 13.65, 0),
        reportType: "일반",
      },
      {
        ...filing("20261002000001", "연기금", "2026-10-02", 10.86, -1.03),
        reportType: "약식",
      },
    ]);

    expect(entries.map((entry) => entry.group)).toEqual([
      "owner",
      "institution",
    ]);
  });

  it("최근 순서로 돌려주고, 받은 배열의 순서는 바꾸지 않는다", () => {
    const input = [
      {
        ...filing("20260914000001", "가", "2026-09-14", 6, 1),
        reportType: "약식" as const,
      },
      {
        ...filing("20261002000001", "나", "2026-10-02", 6, 1),
        reportType: "약식" as const,
      },
    ];

    const entries = filingHistory(input);

    expect(entries.map((entry) => entry.name)).toEqual(["나", "가"]);
    expect(input.map((item) => item.reporterName)).toEqual(["가", "나"]);
  });
});

describe("filingDetail", () => {
  const base = {
    ...filing("20261002000001", "연기금", "2026-10-02", 10.86, -1.03),
    reportType: "약식" as const,
    shares: 1172771,
    sharesChange: -178657,
    reason: "단순추가취득/처분",
  };

  it("바로 전의 지분을 소수 오차 없이 돌려준다", () => {
    expect(filingDetail(base).previousRatio).toBe(11.89);
  });

  it("종류와 묶음은 공시 기록과 같은 규칙으로 가린다", () => {
    const detail = filingDetail(base);

    expect([detail.kind, detail.group, detail.ratioChange]).toEqual([
      "decreased",
      "institution",
      1.03,
    ]);
  });

  it("새로 들어온 경우 바로 전의 지분은 0이다", () => {
    const detail = filingDetail({ ...base, ratio: 5.33, ratioChange: 5.33 });

    expect([detail.kind, detail.previousRatio]).toEqual(["entered", 0]);
  });

  it("주식 수와 사유는 받은 그대로 둔다", () => {
    const detail = filingDetail(base);

    expect([detail.shares, detail.sharesChange, detail.reason]).toEqual([
      1172771,
      -178657,
      "단순추가취득/처분",
    ]);
  });
});
