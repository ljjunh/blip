import { MoveDayListSkeleton } from "@/entities/move";

export function MovesPageLoading() {
  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-8">
      <MoveDayListSkeleton />
    </main>
  );
}
