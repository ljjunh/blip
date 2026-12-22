import { describe, expect, it } from "vitest";
import { recentMoves } from "./move";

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
