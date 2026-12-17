import { notFound } from "next/navigation";
import { CompanyIntro, getCompany } from "@/entities/company";
import { DividendCard, getDividends } from "@/entities/dividend";
import { EarningsCard, getFinancials } from "@/entities/financial";

type StockPageProps = {
  params: Promise<{ stockCode: string }>;
};

export async function StockPage({ params }: StockPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  const [financials, dividends] = await Promise.all([
    getFinancials(company.corp_code),
    getDividends(company.corp_code),
  ]);

  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntro
        name={company.name}
        stockCode={company.stock_code}
        market={company.market}
      />
      <EarningsCard financials={financials} />
      <DividendCard
        dividends={dividends}
        latestYear={financials[0]?.fiscal_year}
      />
    </main>
  );
}
