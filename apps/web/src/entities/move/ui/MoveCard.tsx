import { Card, ListRow, SectionHeader } from "@blip/ui";
import type { Move } from "../model/move";
import { moveHeadline, moveNote, moveRows } from "../model/move-text";
import { MOVE_QUESTION } from "../model/question";

type MoveCardProps = {
  moves: Move[];
};

export function MoveCard({ moves }: MoveCardProps) {
  const rows = moveRows(moves);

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
      <p
        className={`text-t7 whitespace-pre-line text-tertiary ${
          rows.length > 0 ? "pt-2" : ""
        }`}
      >
        {moveNote(moves)}
      </p>
    </Card>
  );
}
