import { CardSkeleton, ListRowSkeleton, Skeleton } from "@blip/ui";
import { LATEST_MOVES_LABEL } from "../model/question";

const ROWS = 5;

export function LatestMovesCardSkeleton() {
  return (
    <CardSkeleton eyebrow={LATEST_MOVES_LABEL}>
      <div className="pb-2">
        <Skeleton className="h-5.5 w-58" />
      </div>
      {Array.from({ length: ROWS }, (_, index) => (
        <ListRowSkeleton key={index} value />
      ))}
      <div className="pt-2">
        <Skeleton className="h-5 w-55" />
      </div>
    </CardSkeleton>
  );
}
