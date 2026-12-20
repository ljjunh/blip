import { CardSkeleton, DataRowSkeleton, Skeleton } from "@blip/ui";
import { DIVIDEND_QUESTION } from "../model/question";

export function DividendCardSkeleton() {
  return (
    <CardSkeleton eyebrow={DIVIDEND_QUESTION}>
      <DataRowSkeleton valueSub />
      <DataRowSkeleton valueSub />
      <DataRowSkeleton />
      <div className="pt-2">
        <Skeleton className="h-5 w-60" />
      </div>
    </CardSkeleton>
  );
}
