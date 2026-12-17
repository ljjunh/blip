import { describe, expect, it } from "vitest";
import { profitChange } from "./profit-change";

describe("profitChange", () => {
  it("흑자끼리는 늘었는지 줄었는지와 차이를 돌려준다", () => {
    expect(profitChange(300, 100)).toEqual({ kind: "increased", amount: 200 });
    expect(profitChange(100, 300)).toEqual({ kind: "decreased", amount: 200 });
  });

  it("적자에서 흑자가 되면 흑자 전환이다", () => {
    expect(profitChange(100, -300)).toEqual({ kind: "turned-to-profit" });
  });

  it("흑자에서 적자가 되면 적자 전환이다", () => {
    expect(profitChange(-100, 300)).toEqual({ kind: "turned-to-loss" });
  });

  it("적자끼리는 적자가 줄었는지 늘었는지와 차이를 돌려준다", () => {
    expect(profitChange(-100, -300)).toEqual({
      kind: "loss-narrowed",
      amount: 200,
    });
    expect(profitChange(-300, -100)).toEqual({
      kind: "loss-widened",
      amount: 200,
    });
  });

  it("0은 흑자로 본다", () => {
    expect(profitChange(0, -100)).toEqual({ kind: "turned-to-profit" });
    expect(profitChange(-100, 0)).toEqual({ kind: "turned-to-loss" });
  });

  it("같으면 same이다", () => {
    expect(profitChange(100, 100)).toEqual({ kind: "same" });
    expect(profitChange(-100, -100)).toEqual({ kind: "same" });
  });
});
