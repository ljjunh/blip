import { FilingDetailSkeleton } from "@/entities/move";

export function FilingPageLoading() {
  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-8">
      <FilingDetailSkeleton />
    </main>
  );
}
