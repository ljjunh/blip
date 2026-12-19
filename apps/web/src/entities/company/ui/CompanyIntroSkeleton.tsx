import { Card, Skeleton } from "@blip/ui";

export function CompanyIntroSkeleton() {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <Skeleton className="size-12 shrink-0" round />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-7.5 w-35" />
          <Skeleton className="h-4.5 w-24" />
        </div>
      </div>
    </Card>
  );
}
