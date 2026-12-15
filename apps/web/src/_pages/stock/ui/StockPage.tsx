import { notFound } from "next/navigation";
import { getCompany } from "@/entities/company";

type StockPageProps = {
  params: Promise<{ stockCode: string }>;
};

export async function StockPage({ params }: StockPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-140 p-4">
      <h1 className="text-t2 font-bold">{company.name}</h1>
      <p className="text-t6 text-secondary">
        {company.stock_code} · {company.market}
      </p>
    </main>
  );
}
