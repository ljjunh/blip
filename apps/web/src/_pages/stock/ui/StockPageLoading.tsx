import { Card, Skeleton } from "@blip/ui";

export function StockPageLoading() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <Card className="flex flex-col gap-3">
        <Skeleton className="h-6.5 w-55" />
        <Skeleton className="h-18 w-full" />
      </Card>
    </main>
  );
}
