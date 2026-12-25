import { Suspense } from "react";
import { FixedBottomCTA } from "@blip/ui";
import { notFound } from "next/navigation";
import { RecordRecentStock } from "@/features/recent-stock/index.client";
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
import {
  getFilings,
  getMoves,
  MOVE_QUESTION,
  MoveCard,
  MoveCardSkeleton,
} from "@/entities/move";
import {
  getShareholders,
  SHAREHOLDER_QUESTION,
  ShareholderCard,
  ShareholderCardSkeleton,
} from "@/entities/shareholder";
import { getWatch } from "@/entities/watch";
import { WatchToggle } from "@/features/watch/index.client";
import { readInApp } from "@/shared/api/in-app";
import { CardErrorBoundary } from "@/shared/ui/CardErrorBoundary";

type StockPageProps = {
  params: Promise<{ stockCode: string }>;
};

type Financials = ReturnType<typeof getFinancials>;
type Dividends = ReturnType<typeof getDividends>;
type Shareholders = ReturnType<typeof getShareholders>;
type Moves = ReturnType<typeof getMoves>;
type Filings = ReturnType<typeof getFilings>;

export async function StockPage({ params }: StockPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  // await하지 않는다. 요청만 시작하고, 기다리는 일은 각 카드의 Suspense 안에서 한다
  const financials = getFinancials(company.corpCode);
  const dividends = getDividends(company.corpCode);
  const shareholders = getShareholders(company.corpCode);
  const moves = getMoves(company.corpCode);
  const filings = getFilings(company.corpCode);

  return (
    <>
      <RecordRecentStock stockCode={company.stockCode} name={company.name} />
      <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-28">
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
        <CardErrorBoundary eyebrow={SHAREHOLDER_QUESTION}>
          <Suspense fallback={<ShareholderCardSkeleton />}>
            <ShareholderSection shareholders={shareholders} />
          </Suspense>
        </CardErrorBoundary>
        <CardErrorBoundary eyebrow={MOVE_QUESTION}>
          <Suspense fallback={<MoveCardSkeleton />}>
            <MoveSection
              stockCode={company.stockCode}
              moves={moves}
              filings={filings}
            />
          </Suspense>
        </CardErrorBoundary>
        <CardErrorBoundary eyebrow={DIVIDEND_QUESTION}>
          <Suspense fallback={<DividendCardSkeleton />}>
            <DividendSection dividends={dividends} financials={financials} />
          </Suspense>
        </CardErrorBoundary>
      </main>
      <Suspense fallback={null}>
        <WatchSection
          stockCode={company.stockCode}
          corpCode={company.corpCode}
        />
      </Suspense>
    </>
  );
}

async function EarningsSection({ financials }: { financials: Financials }) {
  return <EarningsCard financials={await financials} />;
}

async function ShareholderSection({
  shareholders,
}: {
  shareholders: Shareholders;
}) {
  return <ShareholderCard shareholders={await shareholders} />;
}

async function MoveSection({
  stockCode,
  moves,
  filings,
}: {
  stockCode: string;
  moves: Moves;
  filings: Filings;
}) {
  const [moveList, filingList] = await Promise.all([moves, filings]);
  return (
    <MoveCard
      stockCode={stockCode}
      moves={moveList}
      filingCount={filingList.length}
    />
  );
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

async function WatchSection({
  stockCode,
  corpCode,
}: {
  stockCode: string;
  corpCode: string;
}) {
  const [watching, inApp] = await Promise.all([
    getWatch(corpCode).catch(() => false),
    readInApp(),
  ]);

  return (
    <FixedBottomCTA>
      <WatchToggle
        stockCode={stockCode}
        watching={watching}
        inApp={inApp}
      />
    </FixedBottomCTA>
  );
}
