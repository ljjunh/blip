type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={`rounded-sm bg-floated motion-safe:animate-pulse ${className}`}
    />
  );
}
