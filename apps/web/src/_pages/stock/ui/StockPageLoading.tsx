import { Skeleton } from "@blip/ui";

export function StockPageLoading() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 p-4">
      <Skeleton className="h-6.5 w-55" />
      <Skeleton className="h-18 w-full" />
    </main>
  );
}
