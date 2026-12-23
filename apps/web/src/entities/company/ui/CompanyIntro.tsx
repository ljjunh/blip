import type { Market } from "@blip/domain";
import { Avatar, Card } from "@blip/ui";
import { stockCaption } from "../model/company-text";

type CompanyIntroProps = {
  name: string;
  stockCode: string;
  market: Market | null;
};

export function CompanyIntro({ name, stockCode, market }: CompanyIntroProps) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <Avatar name={name} size={48} />
        <div className="min-w-0">
          <h1 className="text-t2 font-bold">{name}</h1>
          <p className="text-t7 text-secondary">
            {stockCaption({ stockCode, market })}
          </p>
        </div>
      </div>
    </Card>
  );
}
