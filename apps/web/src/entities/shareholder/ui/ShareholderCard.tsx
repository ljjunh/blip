import { Card, ListRow, SectionHeader } from "@blip/ui";
import { SHAREHOLDER_QUESTION } from "../model/question";
import type { Shareholder } from "../model/shareholder";
import {
  shareholderHeadline,
  shareholderNote,
  shareholderRows,
} from "../model/shareholder-text";

type ShareholderCardProps = {
  shareholders: Shareholder[];
};

export function ShareholderCard({ shareholders }: ShareholderCardProps) {
  const rows = shareholderRows(shareholders);

  return (
    <Card>
      <SectionHeader
        eyebrow={SHAREHOLDER_QUESTION}
        title={shareholderHeadline(shareholders)}
      />
      {rows.length > 0 && (
        <ul>
          {rows.map((row) => (
            <li key={row.name}>
              <ListRow
                title={row.name}
                subtitle={row.reportedAt}
                value={row.ratio}
              />
            </li>
          ))}
        </ul>
      )}
      <p
        className={`text-t7 whitespace-pre-line text-tertiary ${
          rows.length > 0 ? "pt-2" : ""
        }`}
      >
        {shareholderNote(shareholders)}
      </p>
    </Card>
  );
}
