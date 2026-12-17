import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listRecentDividends } from "@blip/api";
import { db } from "@/shared/api/db";

export async function getDividends(corpCode: string) {
  "use cache";
  cacheLife("days");
  cacheTag("dividend");
  return listRecentDividends(db, corpCode);
}
