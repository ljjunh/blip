import { getFilings, LatestFilingList } from "@/entities/move";
import { RecentStocks } from "@/entities/recent-stock";
import { getWatchlist, Watchlist, WatchlistEmpty } from "@/entities/watch";

const MAIN_CLASS = "mx-auto flex max-w-140 flex-col gap-5 px-4 pt-2 pb-8";

export async function WatchlistPage() {
  const companies = await getWatchlist();

  if (companies.length === 0) {
    return (
      <main className={MAIN_CLASS}>
        <WatchlistEmpty />
        <RecentStocks />
      </main>
    );
  }

  const items = await Promise.all(
    companies.map(async (company) => ({
      stockCode: company.stockCode,
      companyName: company.name,
      latest: (await getFilings(company.corpCode)).at(0) ?? null,
    }))
  );

  return (
    <main className={MAIN_CLASS}>
      <Watchlist count={companies.length}>
        <LatestFilingList items={items} />
      </Watchlist>
    </main>
  );
}
