import Link from "next/link";
import { Card, LinkRow, ListRow, SectionHeader } from "@blip/ui";
import { filingsLinkLabel } from "../model/filing-text";
import type { Move } from "../model/move";
import { moveHeadline, moveNote, moveRows } from "../model/move-text";
import { MOVE_QUESTION } from "../model/question";

type MoveCardProps = {
  stockCode: string;
  moves: Move[];
  // 최근 2년 동안 올라온 공시 전체 건수. 지분이 그대로인 공시도 센다
  filingCount: number;
};

export function MoveCard({ stockCode, moves, filingCount }: MoveCardProps) {
  const rows = moveRows(moves);
  const hasList = rows.length > 0 || filingCount > 0;

  return (
    <Card>
      <SectionHeader eyebrow={MOVE_QUESTION} title={moveHeadline(moves)} />
      {rows.length > 0 && (
        <ul>
          {rows.map((row) => (
            <li key={row.rceptNo}>
              <ListRow
                title={row.name}
                subtitle={row.filedOn}
                value={row.change}
                valueTone={row.tone}
                valueSub={row.ratio}
              />
            </li>
          ))}
        </ul>
      )}
      {filingCount > 0 && (
        <Link href={`/stocks/${stockCode}/filings`} className="block">
          <LinkRow>{filingsLinkLabel(filingCount)}</LinkRow>
        </Link>
      )}
      <p
        className={`text-t7 whitespace-pre-line text-tertiary ${
          hasList ? "pt-2" : ""
        }`}
      >
        {moveNote(moves)}
      </p>
    </Card>
  );
}
