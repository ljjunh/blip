import { Skeleton } from "./Skeleton";

type DataRowSkeletonProps = {
  labelSub?: boolean;
  valueSub?: boolean;
};

export function DataRowSkeleton({
  labelSub = false,
  valueSub = false,
}: DataRowSkeletonProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex flex-col gap-1">
        <Skeleton className={labelSub ? "h-5.25 w-16" : "h-6.5 w-16"} />
        {labelSub && <Skeleton className="h-5 w-21" />}
      </div>
      <div className="flex flex-col items-end gap-1">
        <Skeleton className={valueSub ? "h-5.25 w-24" : "h-6.5 w-24"} />
        {valueSub && <Skeleton className="h-5 w-22" />}
      </div>
    </div>
  );
}
