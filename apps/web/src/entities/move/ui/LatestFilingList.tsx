import Link from "next/link";
import { Card, ListRow } from "@blip/ui";
import { latestFilingRows } from "../model/latest-filing-text";
import type { CompanyLatestFiling } from "../model/move";

type LatestFilingListProps = {
  items: CompanyLatestFiling[];
};

export function LatestFilingList({ items }: LatestFilingListProps) {
  return (
    <Card>
      <ul>
        {latestFilingRows(items).map((row) => (
          <li key={row.stockCode}>
            <Link href={`/stocks/${row.stockCode}`}>
              <ListRow
                title={row.title}
                subtitle={row.subtitle}
                value={row.value?.change}
                valueTone={row.value?.tone}
                valueSub={row.value?.ratio}
                chevron
              />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
