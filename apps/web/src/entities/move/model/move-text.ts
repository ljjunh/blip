import type { Tone } from "@blip/ui";
import type { CompanyMove, FilingEntry, Move, MoveKind } from "./move";

type MoveValue = {
  change: string;
  tone: Tone;
  ratio: string;
};

type MoveRow = MoveValue & {
  rceptNo: string;
  name: string;
  filedOn: string;
};

type LatestMoveRow = MoveValue & {
  rceptNo: string;
  name: string;
  companyName: string;
  stockCode: string;
};

const MAX_ROWS = 5;

const MOVE_TONE: Record<FilingEntry["kind"], Tone> = {
  entered: "up",
  increased: "up",
  decreased: "down",
  exited: "down",
  unchanged: "neutral",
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
    ...moveValue(move),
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

export const LATEST_NOTE =
  "공시는 실제로 사고판 날보다 최대 5영업일 늦게 올라와요.";

export function latestEyebrow(receivedOn: string): string {
  return formatFiledOn(receivedOn);
}

export function latestHeadline(moves: Move[]): string {
  return moves.length === 0
    ? "지분을 크게 바꾼\n큰손이 없어요"
    : `큰손 ${moves.length}곳이\n지분을 바꿨어요`;
}

export function latestLinkLabel(moves: Move[]): string {
  return `${moves.length}곳 모두 보기`;
}

// "새로 들어온 곳 4 · 늘린 곳 3 · 줄인 곳 5". 0인 묶음은 뺀다
export function latestSummary(moves: Move[]): string {
  const count = (...kinds: MoveKind[]) =>
    moves.filter((move) => kinds.includes(move.kind)).length;

  return [
    { label: "새로 들어온 곳", count: count("entered") },
    { label: "늘린 곳", count: count("increased") },
    { label: "줄인 곳", count: count("decreased", "exited") },
  ]
    .filter((group) => group.count > 0)
    .map((group) => `${group.label} ${group.count}`)
    .join(" · ");
}

export function latestRows(moves: CompanyMove[]): LatestMoveRow[] {
  return moves.slice(0, MAX_ROWS).map((move) => ({
    rceptNo: move.rceptNo,
    name: move.name,
    companyName: move.companyName,
    stockCode: move.stockCode,
    ...moveValue(move),
  }));
}

export function moveValue(
  entry: Pick<FilingEntry, "kind" | "ratioChange" | "ratio">
): MoveValue {
  return {
    change: changeText(entry),
    tone: MOVE_TONE[entry.kind],
    ratio: `지분 ${entry.ratio.toFixed(2)}%`,
  };
}

function changeText(entry: Pick<FilingEntry, "kind" | "ratioChange">): string {
  const change = `${entry.ratioChange.toFixed(2)}%p`;
  switch (entry.kind) {
    case "entered":
      return "새로 들어옴";
    case "increased":
      return `${change} 늘림`;
    case "decreased":
      return `${change} 줄임`;
    case "exited":
      return "5% 아래로 줄임";
    case "unchanged":
      return "변화 없음";
  }
}

// "2026-10-02" → "10월 2일"
export function formatDay(receivedOn: string): string {
  const month = Number(receivedOn.slice(5, 7));
  const day = Number(receivedOn.slice(8, 10));
  return `${month}월 ${day}일`;
}

// "2026-10-02" → "10월 2일 공시"
export function formatFiledOn(receivedOn: string): string {
  return `${formatDay(receivedOn)} 공시`;
}
