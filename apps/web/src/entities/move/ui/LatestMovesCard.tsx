import Link from "next/link";
import { Card, LinkRow, ListRow, SectionHeader } from "@blip/ui";
import type { LatestMoves } from "../model/move";
import {
  LATEST_NOTE,
  latestEyebrow,
  latestHeadline,
  latestLinkLabel,
  latestRows,
  latestSummary,
} from "../model/move-text";

export function LatestMovesCard({ receivedOn, moves }: LatestMoves) {
  const rows = latestRows(moves);

  return (
    <Card>
      <SectionHeader
        eyebrow={latestEyebrow(receivedOn)}
        title={latestHeadline(moves)}
      />
      {rows.length > 0 && (
        <>
          <p className="pb-2 text-t6 text-secondary">{latestSummary(moves)}</p>
          <ul>
            {rows.map((row) => (
              <li key={row.rceptNo}>
                <Link href={`/stocks/${row.stockCode}`}>
                  <ListRow
                    title={row.name}
                    subtitle={row.companyName}
                    value={row.change}
                    valueTone={row.tone}
                    valueSub={row.ratio}
                    chevron
                  />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/moves" className="block">
            <LinkRow>{latestLinkLabel(moves)}</LinkRow>
          </Link>
        </>
      )}
      <p className={`text-t7 text-tertiary ${rows.length > 0 ? "pt-2" : ""}`}>
        {LATEST_NOTE}
      </p>
    </Card>
  );
}
