import type { Financial } from "@blip/domain";

export type YearlyFinancial = Pick<
  Financial,
  "fiscalYear" | "revenue" | "operatingProfit"
>;
