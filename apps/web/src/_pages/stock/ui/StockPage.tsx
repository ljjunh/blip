import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CompanyIntro, getCompany } from "@/entities/company";
import {
  DIVIDEND_QUESTION,
  DividendCard,
  DividendCardSkeleton,
  getDividends,
} from "@/entities/dividend";
import {
  EARNINGS_QUESTION,
  EarningsCard,
  EarningsCardSkeleton,
  getFinancials,
} from "@/entities/financial";
import { CardErrorBoundary } from "@/shared/ui/CardErrorBoundary";

type StockPageProps = {
  params: Promise<{ stockCode: string }>;
};

type Financials = ReturnType<typeof getFinancials>;
type Dividends = ReturnType<typeof getDividends>;

export async function StockPage({ params }: StockPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  // await하지 않는다. 요청만 시작하고, 기다리는 일은 각 카드의 Suspense 안에서 한다
  const financials = getFinancials(company.corpCode);
  const dividends = getDividends(company.corpCode);

  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntro
        name={company.name}
        stockCode={company.stockCode}
        market={company.market}
      />
      <CardErrorBoundary eyebrow={EARNINGS_QUESTION}>
        <Suspense fallback={<EarningsCardSkeleton />}>
          <EarningsSection financials={financials} />
        </Suspense>
      </CardErrorBoundary>
      <CardErrorBoundary eyebrow={DIVIDEND_QUESTION}>
        <Suspense fallback={<DividendCardSkeleton />}>
          <DividendSection dividends={dividends} financials={financials} />
        </Suspense>
      </CardErrorBoundary>
    </main>
  );
}

async function EarningsSection({ financials }: { financials: Financials }) {
  return <EarningsCard financials={await financials} />;
}

async function DividendSection({
  dividends,
  financials,
}: {
  dividends: Dividends;
  financials: Financials;
}) {
  const [dividendList, financialList] = await Promise.all([
    dividends,
    financials,
  ]);
  return (
    <DividendCard
      dividends={dividendList}
      latestYear={financialList[0]?.fiscalYear}
    />
  );
}
