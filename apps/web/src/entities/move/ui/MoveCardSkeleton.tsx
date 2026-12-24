import { CardSkeleton, ListRowSkeleton, Skeleton } from "@blip/ui";
import { MOVE_QUESTION } from "../model/question";

export function MoveCardSkeleton() {
  return (
    <CardSkeleton eyebrow={MOVE_QUESTION}>
      <ListRowSkeleton value />
      <div className="pt-2">
        <Skeleton className="h-5 w-55" />
      </div>
    </CardSkeleton>
  );
}
