import { CardSkeleton, Skeleton } from "@blip/ui";
import { LATEST_MOVES_LABEL } from "../model/question";

const ROWS = 5;

export function LatestMovesCardSkeleton() {
  return (
    <CardSkeleton eyebrow={LATEST_MOVES_LABEL}>
      <div className="pb-2">
        <Skeleton className="h-5.5 w-58" />
      </div>
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className="flex items-center gap-3 py-3">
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
      ))}
      <div className="pt-2">
        <Skeleton className="h-5 w-55" />
      </div>
    </CardSkeleton>
  );
}
