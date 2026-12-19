type SkeletonProps = {
  className?: string;
  round?: boolean;
};

export function Skeleton({ className = "", round = false }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={`${
        round ? "rounded-full" : "rounded-sm"
      } bg-floated motion-safe:animate-pulse ${className}`}
    />
  );
}
