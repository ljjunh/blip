import { Suspense } from "react";
import Link from "next/link";
import { Navigator, SearchFieldPlaceholder } from "@blip/ui";
import { SEARCH_PLACEHOLDER } from "@/entities/company";
import {
  getLatestMoves,
  LATEST_MOVES_LABEL,
  LatestMovesCard,
  LatestMovesCardSkeleton,
} from "@/entities/move";
import { RecentStocks } from "@/entities/recent-stock";
import { CardErrorBoundary } from "@/shared/ui/CardErrorBoundary";

export function HomePage() {
  return (
    <>
      <Navigator title="Blip" />
      <main className="mx-auto flex max-w-140 flex-col gap-6 px-4 pt-2 pb-8">
        <div className="flex flex-col gap-4">
          <Link href="/search" className="block">
            <SearchFieldPlaceholder>
              {SEARCH_PLACEHOLDER}
            </SearchFieldPlaceholder>
          </Link>
          <RecentStocks />
        </div>
        <CardErrorBoundary eyebrow={LATEST_MOVES_LABEL}>
          <Suspense fallback={<LatestMovesCardSkeleton />}>
            <LatestMovesSection />
          </Suspense>
        </CardErrorBoundary>
      </main>
    </>
  );
}

async function LatestMovesSection() {
  const latest = await getLatestMoves();
  // 수집된 공시가 아직 하나도 없을 때
  if (!latest) {
    return null;
  }
  return <LatestMovesCard {...latest} />;
}
