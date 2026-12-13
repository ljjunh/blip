// 임시 조사용. 커밋하지 않는다.
import { setTimeout as sleep } from "node:timers/promises";
import { createDbClient } from "@blip/api";
import { fetchCorps } from "./dart/corp-codes";
import { fetchOwnershipFilings } from "./dart/ownership-filings";

const dartKey = process.env.DART_KEY!;
const db = createDbClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

const corps = await fetchCorps(dartKey);
const targets = [
  ...corps.slice(2000, 2200),
  ...corps.slice(2800, 3000),
  ...corps.slice(3200, 3600),
];

for (const corp of targets) {
  const filings = await fetchOwnershipFilings(dartKey, corp.corpCode);
  const inDart = new Set(filings.map((filing) => filing.rceptNo));

  const { data, error } = await db
    .from("ownership_filings")
    .select("rcept_no, received_on, report_type, reporter_name")
    .eq("corp_code", corp.corpCode);
  if (error) {
    throw new Error(error.message);
  }

  for (const row of data) {
    if (!inDart.has(row.rcept_no)) {
      console.log(corp.name, row);
    }
  }
  await sleep(100);
}
console.log("끝");
