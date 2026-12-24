import { Skeleton } from "./Skeleton";

type ListRowSkeletonProps = {
  // 오른쪽 값 자리도 그릴지
  value?: boolean;
};

// ListRow가 들어올 자리. 높이가 같아서 내용이 도착해도 화면이 밀리지 않는다
export function ListRowSkeleton({ value = false }: ListRowSkeletonProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Skeleton className="size-10 shrink-0" round />
      <div className="flex flex-1 flex-col gap-1">
        <Skeleton className="h-5.25 w-24" />
        <Skeleton className="h-5 w-21" />
      </div>
      {value && (
        <div className="flex flex-col items-end gap-1">
          <Skeleton className="h-5.25 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
      )}
    </div>
  );
}
