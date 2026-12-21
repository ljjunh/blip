import { CardSkeleton, Skeleton } from "@blip/ui";
import { SHAREHOLDER_QUESTION } from "../model/question";

export function ShareholderCardSkeleton() {
  return (
    <CardSkeleton eyebrow={SHAREHOLDER_QUESTION}>
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 shrink-0" round />
        <div className="flex flex-1 flex-col gap-1">
          <Skeleton className="h-5.25 w-24" />
          <Skeleton className="h-5 w-21" />
        </div>
        <Skeleton className="h-6.5 w-14" />
      </div>
      <div className="pt-2">
        <Skeleton className="h-5 w-55" />
      </div>
    </CardSkeleton>
  );
}
