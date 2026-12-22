import type { Dividend } from "@blip/domain";

export type YearlyDividend = Pick<Dividend, "fiscalYear" | "perShare">;
