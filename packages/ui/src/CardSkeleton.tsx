import { Card } from "./Card";
import { Skeleton } from "./Skeleton";

type CardSkeletonProps = {
  eyebrow: string;
};

export function CardSkeleton({ eyebrow }: CardSkeletonProps) {
  return (
    <Card className="flex flex-col gap-3">
      <p className="text-t7 font-medium text-secondary">{eyebrow}</p>
      <Skeleton className="h-6.5 w-55" />
      <Skeleton className="h-18 w-full" />
    </Card>
  );
}
