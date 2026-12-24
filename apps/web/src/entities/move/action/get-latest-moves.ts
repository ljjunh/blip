import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listLatestDayOwnershipFilings } from "@blip/api";
import { majorMoves, recentMoves } from "@blip/domain";
import { db } from "@/shared/api/db";
import type { LatestMoves } from "../model/move";
import { toFiling } from "./to-filing";

// 가장 최근에 공시가 들어온 날의 큰 움직임을, 크게 바뀐 순서로 가져온다. 공시가 하나도 없으면 null
export async function getLatestMoves(): Promise<LatestMoves | null> {
  "use cache";
  cacheLife("days");
  cacheTag("ownership");

  const latest = await listLatestDayOwnershipFilings(db);
  if (!latest) {
    return null;
  }

  const companies = new Map(
    latest.filings.map((row) => [row.rcept_no, row.companies])
  );
  const moves = recentMoves(latest.filings.map(toFiling), latest.receivedOn);

  return {
    receivedOn: latest.receivedOn,
    moves: majorMoves(moves).flatMap((move) => {
      const company = companies.get(move.rceptNo);
      return company
        ? [
            {
              ...move,
              companyName: company.name,
              stockCode: company.stock_code,
            },
          ]
        : [];
    }),
  };
}
