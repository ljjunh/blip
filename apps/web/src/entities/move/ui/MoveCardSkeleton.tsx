import { CardSkeleton, Skeleton } from "@blip/ui";
import { MOVE_QUESTION } from "../model/question";

export function MoveCardSkeleton() {
  return (
    <CardSkeleton eyebrow={MOVE_QUESTION}>
      <div className="flex items-center gap-3 py-3">
        <Skeleton className="size-10 shrink-0" round />
        <div className="flex flex-1 flex-col gap-1">
          <Skeleton className="h-5.25 w-24" />
          <Skeleton className="h-5 w-21" />
        </div>
        <div className="flex flex-col items-end gap-1">
          <Skeleton className="h-5.25 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
      <div className="pt-2">
        <Skeleton className="h-5 w-55" />
      </div>
    </CardSkeleton>
  );
}
