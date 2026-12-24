import { Card, ListRowSkeleton, Skeleton } from "@blip/ui";

const ROWS = 4;

export function CompanySearchResultSkeleton() {
  return (
    <div className="flex flex-col gap-1">
      <div className="px-1">
        <Skeleton className="h-5 w-11.25" />
      </div>
      <Card>
        {Array.from({ length: ROWS }, (_, index) => (
          <ListRowSkeleton key={index} />
        ))}
      </Card>
    </div>
  );
}
