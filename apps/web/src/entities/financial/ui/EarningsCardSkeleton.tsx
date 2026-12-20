import { CardSkeleton, DataRowSkeleton, Skeleton } from "@blip/ui";
import { EARNINGS_QUESTION } from "../model/question";

export function EarningsCardSkeleton() {
  return (
    <CardSkeleton eyebrow={EARNINGS_QUESTION}>
      <div className="flex flex-col gap-1 pb-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9.5 w-50" />
        <Skeleton className="h-5 w-45" />
      </div>
      <Skeleton className="h-49.25 w-full" />
      <div className="pt-2">
        <DataRowSkeleton labelSub valueSub />
      </div>
    </CardSkeleton>
  );
}
