import { notFound } from "next/navigation";
import { getCompany } from "@/entities/company";
import { FilingList, getFilings } from "@/entities/move";

type StockFilingsPageProps = {
  params: Promise<{ stockCode: string }>;
  searchParams: Promise<{ by?: string | string[] }>;
};

export async function StockFilingsPage({
  params,
  searchParams,
}: StockFilingsPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  const [entries, { by }] = await Promise.all([
    getFilings(company.corpCode),
    searchParams,
  ]);

  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-8">
      <FilingList stockCode={company.stockCode} entries={entries} by={by} />
    </main>
  );
}
