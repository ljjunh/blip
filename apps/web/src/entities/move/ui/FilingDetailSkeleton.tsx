import { Card, DataRowSkeleton, Skeleton } from "@blip/ui";
import { FILING_DETAIL_NOTE } from "../model/filing-detail-text";

export function FilingDetailSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5 px-1 pb-2">
        <Skeleton className="h-5 w-18" />
        <Skeleton className="h-8.75 w-70" />
        <Skeleton className="h-8.75 w-45" />
      </div>
      <Card className="flex flex-col gap-1.5">
        <Skeleton className="h-6.5 w-29" />
        <Skeleton className="h-10 w-55" />
        <Skeleton className="h-5.75 w-27" />
      </Card>
      <Card>
        <DataRowSkeleton />
        <DataRowSkeleton />
        <div className="flex flex-col gap-1.5 py-3">
          <Skeleton className="h-5.5 w-21" />
          <Skeleton className="h-5 w-50" />
        </div>
        <p className="pt-2 text-t7 text-tertiary">{FILING_DETAIL_NOTE}</p>
      </Card>
      <Card>
        <div className="py-3">
          <Skeleton className="h-6.5 w-37" />
        </div>
        <div className="py-3">
          <Skeleton className="h-6.5 w-52" />
        </div>
      </Card>
    </div>
  );
}
