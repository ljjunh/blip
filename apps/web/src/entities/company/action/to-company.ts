import type { Database } from "@blip/api";
import { isMarket } from "@blip/domain";
import type { Company } from "../model/company";

type CompanyRow = Pick<
  Database["public"]["Tables"]["companies"]["Row"],
  "corp_code" | "stock_code" | "name" | "market"
>;

export function toCompany(row: CompanyRow): Company {
  return {
    corpCode: row.corp_code,
    stockCode: row.stock_code,
    name: row.name,
    market: row.market !== null && isMarket(row.market) ? row.market : null,
  };
}
