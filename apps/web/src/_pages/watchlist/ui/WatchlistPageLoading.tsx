import { LatestFilingListSkeleton } from "@/entities/move";
import { Watchlist } from "@/entities/watch";

export function WatchlistPageLoading() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-5 px-4 pt-2 pb-8">
      <Watchlist>
        <LatestFilingListSkeleton />
      </Watchlist>
    </main>
  );
}
