import type { Tone } from "@blip/ui";
import type { Move, MoveKind } from "./move";

type MoveRow = {
  rceptNo: string;
  name: string;
  filedOn: string;
  change: string;
  tone: Tone;
  ratio: string;
};

const MAX_ROWS = 5;

const MOVE_TONE: Record<MoveKind, Tone> = {
  entered: "up",
  increased: "up",
  decreased: "down",
  exited: "down",
};

export function moveHeadline(moves: Move[]): string {
  return moves.length === 0
    ? "석 달 사이 움직임이 없어요"
    : `석 달 사이 ${moves.length}번 움직였어요`;
}

export function moveRows(moves: Move[]): MoveRow[] {
  return moves.slice(0, MAX_ROWS).map((move) => ({
    rceptNo: move.rceptNo,
    name: move.name,
    filedOn: formatFiledOn(move.receivedOn),
    change: changeText(move),
    tone: MOVE_TONE[move.kind],
    ratio: `지분 ${move.ratio.toFixed(2)}%`,
  }));
}

export function moveNote(moves: Move[]): string {
  const lines: string[] = [];
  if (moves.length > MAX_ROWS) {
    lines.push(`최근 ${MAX_ROWS}건만 보여 드려요.`);
  }
  lines.push("5% 넘게 가진 곳은 지분이 1%p 넘게 바뀌면 공시해요.");
  return lines.join("\n");
}

function changeText(move: Move): string {
  const change = `${move.ratioChange.toFixed(2)}%p`;
  switch (move.kind) {
    case "entered":
      return "새로 들어옴";
    case "increased":
      return `${change} 늘림`;
    case "decreased":
      return `${change} 줄임`;
    case "exited":
      return "5% 아래로 줄임";
  }
}

// "2026-10-02" → "10월 2일 공시"
function formatFiledOn(receivedOn: string): string {
  const month = Number(receivedOn.slice(5, 7));
  const day = Number(receivedOn.slice(8, 10));
  return `${month}월 ${day}일 공시`;
}
