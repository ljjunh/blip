import type { Market } from "@blip/domain";
import { Avatar, Card } from "@blip/ui";
import { marketLabel } from "../model/market-label";

type CompanyIntroProps = {
  name: string;
  stockCode: string;
  market: Market | null;
};

export function CompanyIntro({ name, stockCode, market }: CompanyIntroProps) {
  const label = marketLabel(market);

  return (
    <Card>
      <div className="flex items-center gap-3">
        <Avatar name={name} size={48} />
        <div className="min-w-0">
          <h1 className="text-t2 font-bold">{name}</h1>
          <p className="text-t7 text-secondary">
            {label ? `${stockCode} · ${label}` : stockCode}
          </p>
        </div>
      </div>
    </Card>
  );
}
