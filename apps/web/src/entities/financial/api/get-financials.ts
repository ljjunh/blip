import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listRecentFinancials } from "@blip/api";
import { db } from "@/shared/api/db";

export async function getFinancials(corpCode: string) {
  "use cache";
  cacheLife("days");
  cacheTag("financial");
  return listRecentFinancials(db, corpCode);
}
