import { CardSkeleton, Skeleton } from "@blip/ui";
import { CompanyIntroSkeleton } from "@/entities/company";

export function StockPageLoading() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntroSkeleton />
      <CardSkeleton eyebrow="돈을 벌고 있나요?">
        <Skeleton className="h-18 w-full" />
      </CardSkeleton>
      <CardSkeleton eyebrow="배당을 주나요?">
        <Skeleton className="h-18 w-full" />
      </CardSkeleton>
    </main>
  );
}
