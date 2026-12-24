import type { Database } from "@blip/api";

type FilingRow = Pick<
  Database["public"]["Tables"]["ownership_filings"]["Row"],
  "rcept_no" | "reporter_name" | "received_on" | "ratio" | "ratio_change"
>;

export function toFiling(row: FilingRow) {
  return {
    rceptNo: row.rcept_no,
    reporterName: row.reporter_name,
    receivedOn: row.received_on,
    ratio: row.ratio,
    ratioChange: row.ratio_change,
  };
}
