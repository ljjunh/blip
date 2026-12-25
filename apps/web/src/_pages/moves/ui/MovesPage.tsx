import { getWeeklyMoves, MoveDayList } from "@/entities/move";

type MovesPageProps = {
  searchParams: Promise<{
    by?: string | string[];
    until?: string | string[];
  }>;
};

export async function MovesPage({ searchParams }: MovesPageProps) {
  const { by, until } = await searchParams;
  const moves = await getWeeklyMoves(until);

  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-8">
      <MoveDayList moves={moves} by={by} />
    </main>
  );
}
