import { describe, expect, it } from "vitest";
import { currentHolders } from "./current-holders";

function filing(
  rceptNo: string,
  reporterName: string,
  receivedOn: string,
  ratio: number
) {
  return { rceptNo, reporterName, receivedOn, ratio };
}

describe("currentHolders", () => {
  it("보고자마다 최근 공시만 보고, 5% 아래로 내려간 보고자는 뺀다 (SK하이닉스)", () => {
    const holders = currentHolders([
      filing("20260220000001", "BlackRockFundAdvisors", "2026-02-20", 5.0),
      filing(
        "20260609000001",
        "CapitalResearchandManagementCompany",
        "2026-06-09",
        3.53
      ),
      filing(
        "20260209000001",
        "CapitalResearchandManagementCompany",
        "2026-02-09",
        5.05
      ),
      filing(
        "20251014000002",
        "CapitalResearchandManagementCompany",
        "2025-10-14",
        6.84
      ),
      filing("20260805000001", "SK스퀘어", "2026-08-05", 20.01),
      filing(
        "20251014000001",
        "TheCapitalGroupCompanies,Inc.",
        "2025-10-14",
        0
      ),
      filing(
        "20250708000001",
        "TheCapitalGroupCompanies,Inc.",
        "2025-07-08",
        7.23
      ),
    ]);

    expect(holders).toEqual([
      { name: "SK스퀘어", ratio: 20.01, receivedOn: "2026-08-05" },
      { name: "BlackRockFundAdvisors", ratio: 5.0, receivedOn: "2026-02-20" },
    ]);
  });

  it("같은 날 공시가 둘이면 접수번호가 큰 것이 최근이다", () => {
    const holders = currentHolders([
      filing("20250124000001", "삼성물산", "2025-01-24", 20.07),
      filing("20250124000002", "삼성물산", "2025-01-24", 20.08),
    ]);

    expect(holders).toEqual([
      { name: "삼성물산", ratio: 20.08, receivedOn: "2025-01-24" },
    ]);
  });

  it("서로의 몫을 합쳐 신고한 보고자는 둘 다 남긴다. 합이 100%를 넘어도 그대로 둔다 (넷마블)", () => {
    const holders = currentHolders([
      filing("20261016000001", "CJ ENM", "2026-10-16", 55.85),
      filing("20261016000002", "방준혁", "2026-10-16", 56.02),
    ]);

    expect(holders.map((holder) => holder.name)).toEqual(["방준혁", "CJ ENM"]);
  });

  it("공시가 없으면 빈 목록이다", () => {
    expect(currentHolders([])).toEqual([]);
  });
});
