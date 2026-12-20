import type { ReactNode } from "react";
import { Card } from "./Card";
import { Skeleton } from "./Skeleton";

type CardSkeletonProps = {
  eyebrow: string;
  children: ReactNode;
};

export function CardSkeleton({ eyebrow, children }: CardSkeletonProps) {
  return (
    <Card>
      <div className="flex flex-col gap-1 pb-3">
        <p className="text-t7 font-medium text-secondary">{eyebrow}</p>
        <Skeleton className="h-7.25 w-55" />
      </div>
      {children}
    </Card>
  );
}
