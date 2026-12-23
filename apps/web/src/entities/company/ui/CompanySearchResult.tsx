import Link from "next/link";
import { Card, ListRow, StateMessage } from "@blip/ui";
import type { Company } from "../model/company";
import {
  SEARCH_EMPTY_DESCRIPTION,
  searchCountLabel,
  searchEmptyTitle,
  stockCaption,
} from "../model/company-text";

type CompanySearchResultProps = {
  keyword: string;
  companies: Company[];
};

export function CompanySearchResult({
  keyword,
  companies,
}: CompanySearchResultProps) {
  if (companies.length === 0) {
    return (
      <StateMessage
        title={searchEmptyTitle(keyword)}
        description={SEARCH_EMPTY_DESCRIPTION}
      />
    );
  }

  return (
    <section className="flex flex-col gap-1">
      <h2 className="px-1 text-t7 text-secondary">
        {searchCountLabel(companies)}
      </h2>
      <Card>
        <ul>
          {companies.map((company) => (
            <li key={company.corpCode}>
              <Link href={`/stocks/${company.stockCode}`}>
                <ListRow
                  title={company.name}
                  subtitle={stockCaption(company)}
                  chevron
                />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
