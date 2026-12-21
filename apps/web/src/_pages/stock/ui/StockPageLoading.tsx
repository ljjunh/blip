import { CompanyIntroSkeleton } from "@/entities/company";
import { DividendCardSkeleton } from "@/entities/dividend";
import { EarningsCardSkeleton } from "@/entities/financial";
import { ShareholderCardSkeleton } from "@/entities/shareholder";

export function StockPageLoading() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntroSkeleton />
      <EarningsCardSkeleton />
      <ShareholderCardSkeleton />
      <DividendCardSkeleton />
    </main>
  );
}
