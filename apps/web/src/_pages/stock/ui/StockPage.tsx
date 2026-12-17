import { notFound } from "next/navigation";
import { Card } from "@blip/ui";
import { CompanyIntro, getCompany } from "@/entities/company";
import { getDividends } from "@/entities/dividend";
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
      <Card>
        {dividends.length === 0 && <p className="text-t6">(배당 row 없음)</p>}
        {dividends.map((dividend) => (
          <p key={dividend.fiscal_year} className="text-t6">
            {dividend.fiscal_year}년 주당 {dividend.per_share} / 수익률{" "}
            {dividend.yield_pct} / 성향 {dividend.payout_pct}
          </p>
        ))}
      </Card>
    </main>
  );
}
